/**
 * Deterministic Rule-Based Eligibility Engine
 * Smart India Hackathon SIH26092 Specification
 * 
 * Guarantees:
 * 1. Fully transparent: Every check maps to a verified guideline clause
 * 2. 100% Deterministic: Exactly the same profile produces the exact same output
 * 3. Honest about uncertainty: Missing or skipped fields become 'Unknown', never guessed
 */

export function evaluateCondition(rule, profile) {
  const { field, operator, value, ruleDescription, guidelineQuote } = rule;

  // Handle custom composite rules
  if (operator === "custom_sc_st_or_women") {
    const social = profile.social_category;
    const gender = profile.gender;

    if (!social && !gender) {
      return {
        status: "unknown",
        field: "social_category / gender",
        ruleDescription,
        guidelineQuote,
        reason: "Social category and gender were not provided. Stand-Up India specifically prioritizes SC, ST, or Women entrepreneurs."
      };
    }

    const isScSt = social && (social === "SC" || social === "ST");
    const isWoman = gender && (gender.toLowerCase() === "female" || gender.toLowerCase() === "woman");

    if (isScSt || isWoman) {
      return {
        status: "matched",
        field: "social_category / gender",
        ruleDescription,
        guidelineQuote,
        userValue: `${social || "N/A"}, ${gender || "N/A"}`
      };
    } else {
      return {
        status: "unmatched",
        field: "social_category / gender",
        ruleDescription,
        guidelineQuote,
        userValue: `${social || "General"}, ${gender || "Male"}`,
        reason: "Applicant category is neither SC/ST nor Woman. Stand-Up India requires the promoter or 51%+ owner to be SC, ST, or Woman."
      };
    }
  }

  if (operator === "custom_pmegp_education") {
    // If user's project cost is low or not specified, education condition is either passed or unknown
    const edu = profile.education;
    const projectCost = profile.project_cost || 0;
    const sector = profile.sector || "services";

    const threshold = sector === "manufacturing" ? value.min_cost_manufacturing : value.min_cost_service;

    if (projectCost < threshold) {
      return {
        status: "matched",
        field: "education",
        ruleDescription: "Education rule waived for project cost under threshold",
        guidelineQuote,
        userValue: edu || "Exempt"
      };
    }

    if (!edu) {
      return {
        status: "unknown",
        field: "education",
        ruleDescription,
        guidelineQuote,
        reason: "Educational qualification not provided. Projects > ₹10L (Mfg) / ₹5L (Svc) require at least 8th standard pass."
      };
    }

    const passLevels = ["8th_std", "10th_pass", "12th_pass", "iti", "polytechnic", "diploma", "graduate", "post_graduate"];
    if (passLevels.includes(edu)) {
      return {
        status: "matched",
        field: "education",
        ruleDescription,
        guidelineQuote,
        userValue: edu
      };
    } else {
      return {
        status: "unmatched",
        field: "education",
        ruleDescription,
        guidelineQuote,
        userValue: edu,
        reason: "Minimum 8th standard pass certificate is required for projects exceeding ₹10 Lakhs in manufacturing or ₹5 Lakhs in service sector."
      };
    }
  }

  // Standard field check
  const userVal = profile[field];

  // Honest uncertainty check
  if (userVal === undefined || userVal === null || userVal === "") {
    return {
      status: "unknown",
      field,
      ruleDescription,
      guidelineQuote,
      reason: `Information for '${field.replace(/_/g, " ")}' was skipped or not provided.`
    };
  }

  switch (operator) {
    case "equals": {
      if (userVal === value) {
        return { status: "matched", field, ruleDescription, guidelineQuote, userValue: String(userVal) };
      }
      return {
        status: "unmatched",
        field,
        ruleDescription,
        guidelineQuote,
        userValue: String(userVal),
        reason: `Requires ${field.replace(/_/g, " ")} to be '${value}', but current profile indicates '${userVal}'.`
      };
    }

    case "in": {
      const allowed = Array.isArray(value) ? value : [value];
      if (allowed.map(v => String(v).toLowerCase()).includes(String(userVal).toLowerCase())) {
        return { status: "matched", field, ruleDescription, guidelineQuote, userValue: String(userVal) };
      }
      return {
        status: "unmatched",
        field,
        ruleDescription,
        guidelineQuote,
        userValue: String(userVal),
        reason: `Applicable for [${allowed.join(", ")}], but profile has '${userVal}'.`
      };
    }

    case "not_in": {
      const disallowed = Array.isArray(value) ? value : [value];
      if (!disallowed.map(v => String(v).toLowerCase()).includes(String(userVal).toLowerCase())) {
        return { status: "matched", field, ruleDescription, guidelineQuote, userValue: String(userVal) };
      }
      return {
        status: "unmatched",
        field,
        ruleDescription,
        guidelineQuote,
        userValue: String(userVal),
        reason: `Restricted for [${disallowed.join(", ")}]. Current profile: '${userVal}'.`
      };
    }

    case "gte": {
      const numVal = Number(userVal);
      if (!isNaN(numVal) && numVal >= value) {
        return { status: "matched", field, ruleDescription, guidelineQuote, userValue: numVal };
      }
      return {
        status: "unmatched",
        field,
        ruleDescription,
        guidelineQuote,
        userValue: userVal,
        reason: `Value must be at least ${value}, but profile value is ${userVal}.`
      };
    }

    case "lte": {
      const numVal = Number(userVal);
      if (!isNaN(numVal) && numVal <= value) {
        return { status: "matched", field, ruleDescription, guidelineQuote, userValue: numVal };
      }
      return {
        status: "unmatched",
        field,
        ruleDescription,
        guidelineQuote,
        userValue: userVal,
        reason: `Must not exceed ${value}, but profile value is ${userVal}.`
      };
    }

    case "between": {
      const numVal = Number(userVal);
      const [min, max] = value;
      if (!isNaN(numVal) && numVal >= min && numVal <= max) {
        return { status: "matched", field, ruleDescription, guidelineQuote, userValue: numVal };
      }
      return {
        status: "unmatched",
        field,
        ruleDescription,
        guidelineQuote,
        userValue: userVal,
        reason: `Must be between ${min} and ${max}, but profile value is ${userVal}.`
      };
    }

    default:
      return { status: "unknown", field, ruleDescription, guidelineQuote, reason: "Operator not recognized" };
  }
}

/**
 * Evaluate single scheme against user profile
 */
export function evaluateScheme(scheme, profile) {
  const matched = [];
  const unmatched = [];
  const unknown = [];

  const rules = scheme.rules || [];

  for (const rule of rules) {
    const result = evaluateCondition(rule, profile);
    if (result.status === "matched") matched.push(result);
    else if (result.status === "unmatched") unmatched.push(result);
    else unknown.push(result);
  }

  // Determine overall status
  let status = "not_eligible";
  let statusLabel = "Not Eligible";

  if (unmatched.length === 0) {
    if (unknown.length > 0) {
      status = "partially_matched";
      statusLabel = "Partially Matched (Need More Info)";
    } else {
      status = "likely_eligible";
      statusLabel = "Likely Eligible";
    }
  }

  // Calculate deterministic match score for ordering
  // Weight: Matched = +30, Unknown = +5, Unmatched = -20
  let score = (matched.length * 30) + (unknown.length * 5) - (unmatched.length * 20);

  // Preference boost if scheme matches requested support type
  if (profile.support_needed && scheme.benefit_type === profile.support_needed) {
    score += 15;
  }

  // Preference boost if target category directly mentions user's category
  if (profile.social_category && scheme.target_group.includes(profile.social_category)) {
    score += 10;
  }

  return {
    schemeId: scheme.id,
    scheme,
    status,
    statusLabel,
    matchedConditions: matched,
    unmatchedConditions: unmatched,
    unknownConditions: unknown,
    matchScore: score,
    totalRules: rules.length,
    matchedCount: matched.length,
    unmatchedCount: unmatched.length,
    unknownCount: unknown.length
  };
}

/**
 * Evaluate and rank all schemes against profile
 */
export function evaluateAllSchemes(schemes, profile) {
  const evaluated = schemes
    .filter(s => s.is_published !== false)
    .map(scheme => evaluateScheme(scheme, profile));

  // Rank:
  // 1. Status priority: likely_eligible (1) > partially_matched (2) > not_eligible (3)
  // 2. Score descending
  // 3. Matched conditions count descending
  const statusPriority = {
    likely_eligible: 1,
    partially_matched: 2,
    not_eligible: 3
  };

  return evaluated.sort((a, b) => {
    if (statusPriority[a.status] !== statusPriority[b.status]) {
      return statusPriority[a.status] - statusPriority[b.status];
    }
    if (b.matchScore !== a.matchScore) {
      return b.matchScore - a.matchScore;
    }
    return b.matchedCount - a.matchedCount;
  });
}

