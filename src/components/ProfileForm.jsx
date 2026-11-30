import React, { useState, useRef } from 'react';
import { 
  CheckCircle, 
  ArrowRight, 
  SkipForward, 
  Sparkles,
  ShieldCheck,
  MapPin,
  Check,
  ChevronDown,
  User,
  Briefcase,
  Coins,
  ClipboardCheck
} from 'lucide-react';

export function ProfileForm({ profile, setProfile, onComplete }) {
  const [currentStep, setCurrentStep] = useState(1);
  const [visitedSteps, setVisitedSteps] = useState([1]);
  const totalSteps = 4;
  const stepRefs = useRef({});

  const updateField = (field, value) => {
    setProfile(prev => ({ ...prev, [field]: value }));
  };

  const handleSkip = (field) => {
    setProfile(prev => {
      const copy = { ...prev };
      delete copy[field];
      return copy;
    });
  };

  const goToStep = (stepNum) => {
    setCurrentStep(stepNum);
    setVisitedSteps(prev => (prev.includes(stepNum) ? prev : [...prev, stepNum]));
    setTimeout(() => {
      stepRefs.current[stepNum]?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 120);
  };

  const statesList = [
    "Uttar Pradesh", "Punjab", "Delhi", "Bihar", "Maharashtra", "Karnataka", 
    "Rajasthan", "Tamil Nadu", "West Bengal", "Gujarat", "Madhya Pradesh", 
    "Haryana", "Telangana", "Kerala", "Assam", "Odisha"
  ];

  const loadPreset = (presetType) => {
    if (presetType === "sc_woman_up") {
      setProfile({
        social_category: "SC",
        gender: "female",
        age: 28,
        business_stage: "new",
        sector: "manufacturing",
        annual_income: 180000,
        state: "Uttar Pradesh",
        district: "Lucknow",
        location_type: "rural",
        support_needed: "loan",
        udyam_registered: true,
        disability_status: false,
        is_artisan: false,
        existing_default: false,
        education: "12th_pass"
      });
    } else if (presetType === "artisan_traditional") {
      setProfile({
        social_category: "OBC",
        gender: "male",
        age: 42,
        business_stage: "existing",
        sector: "artisan_craft",
        annual_income: 120000,
        state: "Uttar Pradesh",
        district: "Varanasi",
        location_type: "rural",
        support_needed: "training",
        udyam_registered: false,
        disability_status: false,
        is_artisan: true,
        family_restriction: true,
        government_service: false,
        existing_default: false,
        education: "8th_std"
      });
    } else if (presetType === "punjab_sc") {
      setProfile({
        social_category: "SC",
        gender: "male",
        age: 32,
        business_stage: "new",
        sector: "manufacturing",
        annual_income: 190000,
        state: "Punjab",
        district: "Ludhiana",
        location_type: "urban",
        support_needed: "loan",
        udyam_registered: true,
        disability_status: false,
        is_artisan: false,
        existing_default: false,
        education: "12th_pass"
      });
    } else if (presetType === "food_processing_woman") {
      setProfile({
        social_category: "Minority",
        gender: "female",
        age: 34,
        business_stage: "new",
        sector: "food_processing",
        ownership: "individual",
        annual_income: 240000,
        state: "Delhi",
        district: "Central Delhi",
        location_type: "urban",
        support_needed: "subsidy",
        udyam_registered: true,
        disability_status: false,
        is_artisan: false,
        existing_default: false,
        education: "graduate"
      });
    } else if (presetType === "pwd_entrepreneur") {
      setProfile({
        social_category: "General",
        gender: "male",
        age: 31,
        business_stage: "new",
        sector: "services",
        annual_income: 200000,
        state: "Maharashtra",
        district: "Pune",
        location_type: "urban",
        support_needed: "loan",
        udyam_registered: true,
        disability_status: true,
        is_artisan: false,
        existing_default: false,
        education: "graduate"
      });
    }
    setVisitedSteps([1, 2, 3, 4]);
  };

  const stepsMeta = [
    {
      num: 1,
      title: "Personal & Social Background",
      icon: User,
      summary: [
        profile.social_category || "Category: Unknown",
        profile.gender ? profile.gender.charAt(0).toUpperCase() + profile.gender.slice(1) : "Gender: Unknown",
        profile.age ? `Age ${profile.age}` : null
      ].filter(Boolean).join(" · ")
    },
    {
      num: 2,
      title: "Enterprise Type & Industry Sector",
      icon: Briefcase,
      summary: [
        profile.business_stage ? (profile.business_stage === "new" ? "New Greenfield" : "Existing Unit") : "Stage: Unknown",
        profile.sector ? profile.sector.replace(/_/g, " ") : "Sector: Unknown"
      ].join(" · ")
    },
    {
      num: 3,
      title: "Financial Profile & Operating Location",
      icon: Coins,
      summary: [
        profile.state || "State: Unknown",
        profile.location_type === "rural" ? "Rural" : "Urban",
        profile.annual_income ? `₹${(profile.annual_income / 100000).toFixed(1)}L/yr` : "Income: Unknown"
      ].join(" · ")
    },
    {
      num: 4,
      title: "Support Requirements & Registration Status",
      icon: ClipboardCheck,
      summary: [
        profile.support_needed ? `Need: ${profile.support_needed}` : "Support: Any",
        profile.udyam_registered ? "Udyam Registered" : "No Udyam"
      ].join(" · ")
    }
  ];

  const completionPercent = Math.round((currentStep / totalSteps) * 100);

  return (
    <div className="space-y-6">
      {/* Clean Editorial Header (No cluttering horizontal stage pills) */}
      <div className="bg-white border border-slate-200 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xs">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-widest text-[#EE3E23]">
            Deterministic Scheme Discovery · Guided Assessment
          </span>
          <h1 className="text-xl sm:text-2xl font-bold text-[#11223E] mt-1">
            Check Your Scheme Eligibility
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Complete each stage vertically below. Click any stage header to review or update your answers.
          </p>
        </div>

        {/* Minimal Progress Indicator */}
        <div className="min-w-[190px] bg-[#F7F8FA] border border-slate-200 px-4 py-3">
          <div className="flex items-center justify-between text-xs font-bold text-[#11223E] mb-1.5">
            <span>Stage {currentStep} of {totalSteps}</span>
            <span className="text-[#EE3E23] font-mono">{completionPercent}%</span>
          </div>
          <div className="w-full h-1.5 bg-slate-200 overflow-hidden">
            <div 
              className="h-full bg-[#EE3E23] transition-all duration-500 ease-out"
              style={{ width: `${completionPercent}%` }}
            ></div>
          </div>
        </div>
      </div>

      {/* Main 12-Column Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* LEFT 8 COLUMNS: Vertical Animated Stepper Timeline */}
        <div className="lg:col-span-8 relative">
          <div className="space-y-4">
            {stepsMeta.map((step, index) => {
              const isOpen = currentStep === step.num;
              const isCompleted = currentStep > step.num || (visitedSteps.includes(step.num) && !isOpen && step.num < currentStep);
              const isLast = index === stepsMeta.length - 1;
              const StepIcon = step.icon;

              return (
                <div
                  key={step.num}
                  ref={(el) => (stepRefs.current[step.num] = el)}
                  className="relative flex gap-3 sm:gap-4"
                >
                  {/* Vertical Timeline Rail & Node */}
                  <div className="flex flex-col items-center shrink-0 pt-4">
                    <button
                      type="button"
                      onClick={() => goToStep(step.num)}
                      className={`w-9 h-9 flex items-center justify-center text-xs font-bold border-2 transition-all duration-300 z-10 focus:outline-none ${
                        isOpen
                          ? "bg-[#EE3E23] border-[#EE3E23] text-white shadow-md scale-110"
                          : isCompleted
                            ? "bg-[#0B1E3D] border-[#0B1E3D] text-white"
                            : "bg-white border-slate-300 text-slate-500 hover:border-[#EE3E23]"
                      }`}
                    >
                      {isCompleted ? <Check className="w-4 h-4 text-emerald-400 stroke-[2.5]" /> : step.num}
                    </button>

                    {!isLast && (
                      <div
                        className={`w-0.5 flex-1 mt-1 transition-colors duration-500 ${
                          isCompleted ? "bg-[#0B1E3D]" : "bg-slate-200"
                        }`}
                      ></div>
                    )}
                  </div>

                  {/* Step Accordion Card with Buttery-Smooth Grid Height Animation */}
                  <div
                    className={`flex-1 bg-white border transition-all duration-300 ${
                      isOpen
                        ? "border-[#0B1E3D] shadow-md"
                        : "border-slate-200 hover:border-slate-300 shadow-2xs"
                    }`}
                  >
                    {/* Clickable Stage Header */}
                    <button
                      type="button"
                      onClick={() => goToStep(step.num)}
                      className={`w-full px-4 sm:px-6 py-4 flex items-center justify-between gap-3 text-left transition-colors focus:outline-none ${
                        isOpen ? "bg-[#0B1E3D] text-white" : "bg-white text-[#11223E] hover:bg-slate-50/70"
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <StepIcon className={`w-4 h-4 shrink-0 ${isOpen ? "text-[#EE3E23]" : "text-slate-400"}`} />
                        <div className="min-w-0">
                          <div className={`text-[10px] font-bold uppercase tracking-widest ${isOpen ? "text-orange-300" : "text-slate-400"}`}>
                            Stage {step.num} of {totalSteps}
                          </div>
                          <h2 className="text-sm sm:text-base font-bold truncate">
                            {step.title}
                          </h2>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 shrink-0">
                        {!isOpen && (
                          <span className="hidden sm:inline-block text-[11px] font-medium px-2.5 py-1 bg-[#F7F8FA] border border-slate-200 text-slate-600 capitalize">
                            {step.summary}
                          </span>
                        )}
                        <ChevronDown
                          className={`w-4 h-4 transition-transform duration-300 ${
                            isOpen ? "rotate-180 text-white" : "text-slate-400"
                          }`}
                        />
                      </div>
                    </button>

                    {/* Animated Collapsible Content Track (Seamless CSS Grid Row Transition) */}
                    <div
                      className={`grid transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div className="p-5 sm:p-6 space-y-6 border-t border-slate-100">
                          
                          {/* STAGE 1 BODY */}
                          {step.num === 1 && (
                            <div className="space-y-5">
                              {/* Social Category */}
                              <div>
                                <div className="flex items-center justify-between mb-2">
                                  <label className="block text-xs sm:text-sm font-bold text-[#11223E]">
                                    Social Category <span className="text-[#EE3E23]">*</span>
                                  </label>
                                  <button
                                    type="button"
                                    onClick={() => handleSkip("social_category")}
                                    className="text-xs text-slate-500 hover:text-[#EE3E23] flex items-center gap-1 focus:outline-none"
                                  >
                                    <SkipForward className="w-3 h-3" /> Skip (Unknown)
                                  </button>
                                </div>
                                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2">
                                  {[
                                    { id: "SC", label: "Scheduled Caste (SC)" },
                                    { id: "ST", label: "Scheduled Tribe (ST)" },
                                    { id: "OBC", label: "Other Backward Class (OBC)" },
                                    { id: "Minority", label: "Minority Community" },
                                    { id: "EWS", label: "Economically Weaker (EWS)" },
                                    { id: "General", label: "General" },
                                  ].map(item => (
                                    <button
                                      key={item.id}
                                      type="button"
                                      onClick={() => updateField("social_category", item.id)}
                                      className={`p-3 border text-left text-xs font-medium transition focus:outline-none ${
                                        profile.social_category === item.id
                                          ? "border-[#EE3E23] bg-[#EE3E23]/5 text-[#11223E] font-semibold"
                                          : "border-slate-200 hover:border-slate-300 bg-white text-slate-700"
                                      }`}
                                    >
                                      {item.label}
                                    </button>
                                  ))}
                                </div>
                              </div>

                              {/* Gender */}
                              <div>
                                <div className="flex items-center justify-between mb-2">
                                  <label className="block text-xs sm:text-sm font-bold text-[#11223E]">
                                    Gender <span className="text-[#EE3E23]">*</span>
                                  </label>
                                  <button
                                    type="button"
                                    onClick={() => handleSkip("gender")}
                                    className="text-xs text-slate-500 hover:text-[#EE3E23] flex items-center gap-1 focus:outline-none"
                                  >
                                    <SkipForward className="w-3 h-3" /> Skip
                                  </button>
                                </div>
                                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                                  {[
                                    { id: "female", label: "Woman / Female" },
                                    { id: "male", label: "Male" },
                                    { id: "transgender", label: "Transgender / Other" },
                                  ].map(item => (
                                    <button
                                      key={item.id}
                                      type="button"
                                      onClick={() => updateField("gender", item.id)}
                                      className={`p-3 border text-center text-xs font-medium transition focus:outline-none ${
                                        profile.gender === item.id
                                          ? "border-[#EE3E23] bg-[#EE3E23]/5 text-[#11223E] font-semibold"
                                          : "border-slate-200 hover:border-slate-300 bg-white text-slate-700"
                                      }`}
                                    >
                                      {item.label}
                                    </button>
                                  ))}
                                </div>
                              </div>

                              {/* Age & Disability */}
                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div>
                                  <label className="block text-xs sm:text-sm font-bold text-[#11223E] mb-1.5">
                                    Applicant Age (Years)
                                  </label>
                                  <input
                                    type="number"
                                    min="16"
                                    max="85"
                                    value={profile.age || ""}
                                    onChange={(e) => updateField("age", Number(e.target.value))}
                                    placeholder="e.g. 28"
                                    className="w-full px-3.5 py-2.5 border border-slate-300 focus:outline-none focus:border-[#0B1E3D] text-xs sm:text-sm bg-white"
                                  />
                                </div>

                                <div>
                                  <label className="block text-xs sm:text-sm font-bold text-[#11223E] mb-1.5">
                                    Person with Disability (Divyangjan)?
                                  </label>
                                  <div className="flex gap-2">
                                    <button
                                      type="button"
                                      onClick={() => updateField("disability_status", true)}
                                      className={`flex-1 py-2.5 px-3 border text-xs font-medium transition focus:outline-none ${
                                        profile.disability_status === true
                                          ? "border-[#EE3E23] bg-[#EE3E23]/5 text-[#11223E] font-semibold"
                                          : "border-slate-200 bg-white text-slate-700 hover:border-slate-300"
                                      }`}
                                    >
                                      Yes (40%+ UDID)
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => updateField("disability_status", false)}
                                      className={`flex-1 py-2.5 px-3 border text-xs font-medium transition focus:outline-none ${
                                        profile.disability_status === false
                                          ? "border-[#0B1E3D] bg-[#0B1E3D] text-white font-semibold"
                                          : "border-slate-200 bg-white text-slate-700 hover:border-slate-300"
                                      }`}
                                    >
                                      No
                                    </button>
                                  </div>
                                </div>
                              </div>

                              {/* Educational Qualification */}
                              <div>
                                <label className="block text-xs sm:text-sm font-bold text-[#11223E] mb-1.5">
                                  Educational Qualification
                                </label>
                                <select
                                  value={profile.education || ""}
                                  onChange={(e) => updateField("education", e.target.value)}
                                  className="w-full px-3.5 py-2.5 border border-slate-300 focus:outline-none focus:border-[#0B1E3D] text-xs sm:text-sm bg-white"
                                >
                                  <option value="">Select Qualification (Optional)</option>
                                  <option value="below_8th">Below 8th Standard</option>
                                  <option value="8th_std">8th Standard Pass</option>
                                  <option value="10th_pass">10th Standard / Matriculation</option>
                                  <option value="12th_pass">12th Standard / Intermediate</option>
                                  <option value="iti">ITI / Polytechnic Diploma</option>
                                  <option value="graduate">Graduate / Degree Holder</option>
                                  <option value="post_graduate">Post Graduate &amp; Above</option>
                                </select>
                              </div>
                            </div>
                          )}

                          {/* STAGE 2 BODY */}
                          {step.num === 2 && (
                            <div className="space-y-5">
                              {/* Business Stage */}
                              <div>
                                <div className="flex items-center justify-between mb-2">
                                  <label className="block text-xs sm:text-sm font-bold text-[#11223E]">
                                    Business Stage <span className="text-[#EE3E23]">*</span>
                                  </label>
                                  <button
                                    type="button"
                                    onClick={() => handleSkip("business_stage")}
                                    className="text-xs text-slate-500 hover:text-[#EE3E23] flex items-center gap-1 focus:outline-none"
                                  >
                                    <SkipForward className="w-3 h-3" /> Skip
                                  </button>
                                </div>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                  <button
                                    type="button"
                                    onClick={() => updateField("business_stage", "new")}
                                    className={`p-3.5 border text-left transition focus:outline-none ${
                                      profile.business_stage === "new"
                                        ? "border-[#EE3E23] bg-[#EE3E23]/5 text-[#11223E]"
                                        : "border-slate-200 bg-white hover:border-slate-300"
                                    }`}
                                  >
                                    <div className="font-bold text-xs sm:text-sm">New Enterprise (Greenfield)</div>
                                    <div className="text-[11px] text-slate-500 mt-0.5">Starting a brand new venture or project from scratch</div>
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => updateField("business_stage", "existing")}
                                    className={`p-3.5 border text-left transition focus:outline-none ${
                                      profile.business_stage === "existing"
                                        ? "border-[#EE3E23] bg-[#EE3E23]/5 text-[#11223E]"
                                        : "border-slate-200 bg-white hover:border-slate-300"
                                    }`}
                                  >
                                    <div className="font-bold text-xs sm:text-sm">Existing Enterprise (Expansion)</div>
                                    <div className="text-[11px] text-slate-500 mt-0.5">Already operating, seeking expansion or technology upgrade</div>
                                  </button>
                                </div>
                              </div>

                              {/* Sector / Trade */}
                              <div>
                                <div className="flex items-center justify-between mb-2">
                                  <label className="block text-xs sm:text-sm font-bold text-[#11223E]">
                                    Industry Sector / Activity
                                  </label>
                                  <button
                                    type="button"
                                    onClick={() => handleSkip("sector")}
                                    className="text-xs text-slate-500 hover:text-[#EE3E23] flex items-center gap-1 focus:outline-none"
                                  >
                                    <SkipForward className="w-3 h-3" /> Skip
                                  </button>
                                </div>
                                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2">
                                  {[
                                    { id: "manufacturing", label: "Manufacturing & Production" },
                                    { id: "services", label: "Service Enterprise" },
                                    { id: "trading", label: "Retail / Wholesale Trading" },
                                    { id: "food_processing", label: "Food Processing (ODOP)" },
                                    { id: "artisan_craft", label: "Artisanal Craft (18 Trades)" },
                                    { id: "street_vendor", label: "Street Vending / Hawkers" },
                                  ].map(item => (
                                    <button
                                      key={item.id}
                                      type="button"
                                      onClick={() => {
                                        updateField("sector", item.id);
                                        updateField("is_artisan", item.id === "artisan_craft");
                                      }}
                                      className={`p-3 border text-left text-xs font-medium transition focus:outline-none ${
                                        profile.sector === item.id
                                          ? "border-[#EE3E23] bg-[#EE3E23]/5 text-[#11223E] font-semibold"
                                          : "border-slate-200 bg-white text-slate-700 hover:border-slate-300"
                                      }`}
                                    >
                                      {item.label}
                                    </button>
                                  ))}
                                </div>
                              </div>

                              {profile.sector === "artisan_craft" && (
                                <div className="p-3.5 bg-[#F7F5F0] border border-amber-900/15 text-[#11223E] text-xs space-y-2">
                                  <div className="font-bold flex items-center gap-1.5 text-[#B46E41]">
                                    <Sparkles className="w-4 h-4 shrink-0" />
                                    <span>PM Vishwakarma Traditional Craft Details</span>
                                  </div>
                                  <p className="leading-relaxed text-slate-600 text-[11px]">
                                    Covers 18 trades: Carpenter, Boat Maker, Blacksmith, Sculptor, Goldsmith, Potter, Cobbler, Mason, Tailor, Barber, etc.
                                  </p>
                                  <div className="flex items-start gap-2 pt-1">
                                    <input
                                      type="checkbox"
                                      id="gov_service_check"
                                      checked={profile.government_service === false}
                                      onChange={(e) => updateField("government_service", !e.target.checked)}
                                      className="mt-0.5 accent-[#EE3E23]"
                                    />
                                    <label htmlFor="gov_service_check" className="text-slate-800 text-[11px] leading-snug">
                                      No member of my immediate family is in regular Government Service.
                                    </label>
                                  </div>
                                </div>
                              )}
                            </div>
                          )}

                          {/* STAGE 3 BODY */}
                          {step.num === 3 && (
                            <div className="space-y-5">
                              {/* Annual Household Income */}
                              <div>
                                <div className="flex items-center justify-between mb-2">
                                  <label className="block text-xs sm:text-sm font-bold text-[#11223E]">
                                    Annual Household Income / Turnover (₹ INR)
                                  </label>
                                  <button
                                    type="button"
                                    onClick={() => handleSkip("annual_income")}
                                    className="text-xs text-slate-500 hover:text-[#EE3E23] flex items-center gap-1 focus:outline-none"
                                  >
                                    <SkipForward className="w-3 h-3" /> Skip
                                  </button>
                                </div>
                                <input
                                  type="number"
                                  value={profile.annual_income || ""}
                                  onChange={(e) => updateField("annual_income", Number(e.target.value))}
                                  placeholder="e.g. 180000"
                                  className="w-full px-3.5 py-2.5 border border-slate-300 focus:outline-none focus:border-[#0B1E3D] text-xs sm:text-sm bg-white"
                                />
                                <div className="flex flex-wrap gap-1.5 mt-2">
                                  <span className="text-[11px] text-slate-500 self-center">Quick Presets:</span>
                                  {[
                                    { label: "₹1.5 Lakh", val: 150000 },
                                    { label: "₹2.5 Lakh (< ₹3L)", val: 250000 },
                                    { label: "₹5.0 Lakh", val: 500000 },
                                    { label: "₹10.0 Lakh", val: 1000000 },
                                  ].map(p => (
                                    <button
                                      key={p.val}
                                      type="button"
                                      onClick={() => updateField("annual_income", p.val)}
                                      className="text-[11px] px-2.5 py-1 border border-slate-200 bg-slate-50 hover:bg-slate-100 text-[#11223E] font-medium"
                                    >
                                      {p.label}
                                    </button>
                                  ))}
                                </div>
                              </div>

                              {/* State & District */}
                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div>
                                  <label className="block text-xs sm:text-sm font-bold text-[#11223E] mb-1.5">
                                    Operating State
                                  </label>
                                  <select
                                    value={profile.state || ""}
                                    onChange={(e) => updateField("state", e.target.value)}
                                    className="w-full px-3.5 py-2.5 border border-slate-300 focus:outline-none focus:border-[#0B1E3D] text-xs sm:text-sm bg-white"
                                  >
                                    <option value="">Select State</option>
                                    {statesList.map(s => (
                                      <option key={s} value={s}>{s}</option>
                                    ))}
                                  </select>
                                </div>

                                <div>
                                  <label className="block text-xs sm:text-sm font-bold text-[#11223E] mb-1.5">
                                    District Name
                                  </label>
                                  <input
                                    type="text"
                                    value={profile.district || ""}
                                    onChange={(e) => updateField("district", e.target.value)}
                                    placeholder="e.g. Lucknow, Ludhiana, Varanasi"
                                    className="w-full px-3.5 py-2.5 border border-slate-300 focus:outline-none focus:border-[#0B1E3D] text-xs sm:text-sm bg-white"
                                  />
                                </div>
                              </div>

                              {/* Location Classification */}
                              <div>
                                <label className="block text-xs sm:text-sm font-bold text-[#11223E] mb-1.5">
                                  Location Classification
                                </label>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                                  <button
                                    type="button"
                                    onClick={() => updateField("location_type", "rural")}
                                    className={`p-3 border text-center text-xs font-medium transition focus:outline-none ${
                                      profile.location_type === "rural"
                                        ? "border-[#EE3E23] bg-[#EE3E23]/5 text-[#11223E] font-semibold"
                                        : "border-slate-200 bg-white text-slate-700 hover:border-slate-300"
                                    }`}
                                  >
                                    Rural Area (Higher 35% PMEGP subsidy)
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => updateField("location_type", "urban")}
                                    className={`p-3 border text-center text-xs font-medium transition focus:outline-none ${
                                      profile.location_type === "urban"
                                        ? "border-[#EE3E23] bg-[#EE3E23]/5 text-[#11223E] font-semibold"
                                        : "border-slate-200 bg-white text-slate-700 hover:border-slate-300"
                                    }`}
                                  >
                                    Urban / Municipal Area
                                  </button>
                                </div>
                              </div>
                            </div>
                          )}

                          {/* STAGE 4 BODY */}
                          {step.num === 4 && (
                            <div className="space-y-5">
                              {/* Kind of Support Needed */}
                              <div>
                                <label className="block text-xs sm:text-sm font-bold text-[#11223E] mb-2">
                                  Primary Kind of Support Needed
                                </label>
                                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                                  {[
                                    { id: "loan", label: "Bank Loan" },
                                    { id: "subsidy", label: "Subsidy" },
                                    { id: "training", label: "Toolkits" },
                                    { id: "guarantee", label: "Guarantee" },
                                  ].map(item => (
                                    <button
                                      key={item.id}
                                      type="button"
                                      onClick={() => updateField("support_needed", item.id)}
                                      className={`p-3 border text-center text-xs font-medium transition focus:outline-none ${
                                        profile.support_needed === item.id
                                          ? "border-[#EE3E23] bg-[#EE3E23]/5 text-[#11223E] font-semibold"
                                          : "border-slate-200 bg-white text-slate-700 hover:border-slate-300"
                                      }`}
                                    >
                                      {item.label}
                                    </button>
                                  ))}
                                </div>
                              </div>

                              {/* Current Business Status */}
                              <div className="border border-slate-200 p-4 space-y-3 bg-[#F7F8FA]">
                                <span className="text-[11px] font-bold text-[#11223E] uppercase tracking-wider block">
                                  Current Business Status
                                </span>

                                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                                  <div>
                                    <div className="text-xs sm:text-sm font-semibold text-[#11223E]">Udyam MSME Registration Certificate?</div>
                                    <div className="text-[11px] text-slate-500">Free online MSME registration on udyamregistration.gov.in</div>
                                  </div>
                                  <div className="flex gap-1.5 self-start sm:self-auto">
                                    <button
                                      type="button"
                                      onClick={() => updateField("udyam_registered", true)}
                                      className={`px-3.5 py-1.5 text-xs font-semibold border transition focus:outline-none ${
                                        profile.udyam_registered === true ? "bg-[#0B1E3D] text-white border-[#0B1E3D]" : "bg-white border-slate-300 text-slate-700"
                                      }`}
                                    >
                                      Yes
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => updateField("udyam_registered", false)}
                                      className={`px-3.5 py-1.5 text-xs font-semibold border transition focus:outline-none ${
                                        profile.udyam_registered === false ? "bg-[#EE3E23] text-white border-[#EE3E23]" : "bg-white border-slate-300 text-slate-700"
                                      }`}
                                    >
                                      No
                                    </button>
                                  </div>
                                </div>

                                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-3 border-t border-slate-200">
                                  <div>
                                    <div className="text-xs sm:text-sm font-semibold text-[#11223E]">Any past bank loan default or willful NPA?</div>
                                    <div className="text-[11px] text-slate-500">Stand-Up India and PMMY require a clear repayment record</div>
                                  </div>
                                  <div className="flex gap-1.5 self-start sm:self-auto">
                                    <button
                                      type="button"
                                      onClick={() => updateField("existing_default", true)}
                                      className={`px-3.5 py-1.5 text-xs font-semibold border transition focus:outline-none ${
                                        profile.existing_default === true ? "bg-[#EE3E23] text-white border-[#EE3E23]" : "bg-white border-slate-300 text-slate-700"
                                      }`}
                                    >
                                      Yes
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => updateField("existing_default", false)}
                                      className={`px-3.5 py-1.5 text-xs font-semibold border transition focus:outline-none ${
                                        profile.existing_default === false ? "bg-[#0B1E3D] text-white border-[#0B1E3D]" : "bg-white border-slate-300 text-slate-700"
                                      }`}
                                    >
                                      No
                                    </button>
                                  </div>
                                </div>
                              </div>
                            </div>
                          )}

                          {/* Stage Action Button Row */}
                          <div className="flex items-center justify-end pt-3 border-t border-slate-100">
                            {step.num < totalSteps ? (
                              <button
                                type="button"
                                onClick={() => goToStep(step.num + 1)}
                                className="flex items-center gap-2 px-5 py-2.5 bg-[#EE3E23] hover:bg-[#d63219] text-white text-xs sm:text-sm font-semibold shadow-xs transition focus:outline-none"
                              >
                                <span>Save &amp; Continue to Stage {step.num + 1}</span>
                                <ArrowRight className="w-4 h-4" />
                              </button>
                            ) : (
                              <button
                                type="button"
                                onClick={onComplete}
                                className="flex items-center gap-2 px-6 py-2.5 bg-[#0B1E3D] hover:bg-[#15315e] text-white text-xs sm:text-sm font-semibold shadow-sm transition focus:outline-none"
                              >
                                <CheckCircle className="w-4 h-4 text-[#EE3E23]" />
                                <span>Evaluate &amp; Match Schemes</span>
                              </button>
                            )}
                          </div>

                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* RIGHT 4 COLUMNS: Sticky Editorial Sidebar */}
        <div className="lg:col-span-4 space-y-5 lg:sticky lg:top-24">
          {/* Quick Presets Box */}
          <div className="bg-white border border-slate-200 p-5 shadow-xs space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#11223E]">
              Sample Demo Profiles (1-Click Fill)
            </h3>
            <div className="grid grid-cols-1 gap-2">
              {[
                { id: "sc_woman_up", title: "SC Woman Founder (UP)", desc: "Lucknow · Rural · Manufacturing" },
                { id: "punjab_sc", title: "SC Founder (Punjab)", desc: "Ludhiana · Urban · Micro Unit" },
                { id: "artisan_traditional", title: "Artisan Craftsperson (UP)", desc: "Varanasi · Traditional Trade" },
                { id: "food_processing_woman", title: "Woman Food Unit", desc: "Minority · PMFME / ODOP" },
                { id: "pwd_entrepreneur", title: "Divyangjan Founder", desc: "Services · 40%+ UDID" }
              ].map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => loadPreset(preset.id)}
                  className="w-full text-left p-2.5 border border-slate-200 hover:border-[#EE3E23] hover:bg-[#EE3E23]/5 transition focus:outline-none group"
                >
                  <div className="text-xs font-bold text-[#11223E] group-hover:text-[#EE3E23] transition-colors">
                    {preset.title}
                  </div>
                  <div className="text-[11px] text-slate-500">{preset.desc}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Honest Uncertainty & Privacy Guarantee */}
          <div className="bg-[#F7F5F0] border border-amber-900/15 p-5 space-y-3 text-xs">
            <div className="flex items-center gap-2 font-bold text-[#11223E]">
              <ShieldCheck className="w-4 h-4 text-[#EE3E23] shrink-0" />
              <span>Honest Uncertainty &amp; Privacy</span>
            </div>
            <p className="text-slate-600 leading-relaxed text-[11px]">
              Skipped fields are transparently marked as <strong>Unknown</strong>—our rule engine never guesses or hallucinates eligibility.
            </p>
            <div className="pt-2 border-t border-amber-900/10 flex items-center justify-between text-[11px] text-[#11223E]">
              <span className="flex items-center gap-1 font-semibold">
                <MapPin className="w-3.5 h-3.5 text-[#EE3E23]" />
                Current State:
              </span>
              <span className="font-bold">{profile.state || "Not Set"}</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
