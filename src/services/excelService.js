import * as XLSX from 'xlsx';

/**
 * Converts a scheme object into a clean, human-editable Excel row
 */
function schemeToExcelRow(s) {
  const ageRule = s.rules?.find(r => r.field === 'age');
  const minAge = ageRule?.operator === 'gte' ? ageRule.value : ageRule?.operator === 'between' ? ageRule.value?.[0] : '';
  const maxAge = ageRule?.operator === 'between' ? ageRule.value?.[1] : '';

  const catRule = s.rules?.find(r => r.field === 'social_category');
  const categories = catRule
    ? Array.isArray(catRule.value) ? catRule.value.join(', ') : String(catRule.value)
    : '';

  const genderRule = s.rules?.find(r => r.field === 'gender');
  const gender = genderRule
    ? Array.isArray(genderRule.value) ? genderRule.value.join(', ') : String(genderRule.value)
    : '';

  return {
    id: s.id || '',
    name: s.name || '',
    name_hi: s.name_hi || '',
    agency: s.agency || '',
    target_group: s.target_group || '',
    geography: s.geography || 'National',
    applicable_states: Array.isArray(s.applicableStates) && s.applicableStates.length > 0
      ? s.applicableStates.join(', ')
      : 'All',
    benefit_type: s.benefit_type || 'loan',
    benefits_summary: s.benefits_summary || '',
    max_amount: s.max_amount || 0,
    subsidy_percentage: s.subsidy_percentage || '',
    collateral_required: s.collateral_required ? 'Yes' : 'No',
    rule_min_age: minAge,
    rule_max_age: maxAge,
    rule_categories: categories,
    rule_gender: gender,
    required_docs_summary: (s.required_documents || []).map(d => d.name).join(' | '),
    official_url: s.official_url || '',
    source_guideline: s.source_guideline || '',
    last_verified_date: s.last_verified_date || new Date().toISOString().split('T')[0],
    reviewer: s.reviewer || 'Admin Reviewer',
    is_published: s.is_published !== false ? 'Yes' : 'No'
  };
}

/**
 * Converts a partner object into a flat Excel row
 */
function partnerToExcelRow(p) {
  return {
    id: p.id || '',
    name: p.name || '',
    type: p.type || 'District Industries Centre (DIC)',
    state: p.state || '',
    district: p.district || '',
    pincode: p.pincode || '',
    address: p.address || '',
    phone: p.phone || '',
    email: p.email || '',
    website: p.website || '',
    schemes_handled: Array.isArray(p.schemes_handled) ? p.schemes_handled.join(', ') : '',
    lat: p.lat || '',
    lng: p.lng || '',
    verified_date: p.verified_date || new Date().toISOString().split('T')[0]
  };
}

/**
 * Exports all active Schemes + Partners into a single multi-sheet .xlsx Workbook
 */
export function exportMasterWorkbook(schemes, partners) {
  const wb = XLSX.utils.book_new();

  const schemeRows = schemes.map(schemeToExcelRow);
  const partnerRows = partners.map(partnerToExcelRow);

  const wsSchemes = XLSX.utils.json_to_sheet(schemeRows);
  const wsPartners = XLSX.utils.json_to_sheet(partnerRows);

  // Set readable column widths
  wsSchemes['!cols'] = [
    { wch: 24 }, { wch: 36 }, { wch: 32 }, { wch: 32 }, { wch: 32 },
    { wch: 18 }, { wch: 20 }, { wch: 12 }, { wch: 45 }, { wch: 14 },
    { wch: 25 }, { wch: 12 }, { wch: 10 }, { wch: 10 }, { wch: 18 },
    { wch: 14 }, { wch: 38 }, { wch: 30 }, { wch: 28 }, { wch: 14 },
    { wch: 20 }, { wch: 10 }
  ];
  wsPartners['!cols'] = [
    { wch: 12 }, { wch: 38 }, { wch: 26 }, { wch: 16 }, { wch: 16 },
    { wch: 10 }, { wch: 40 }, { wch: 16 }, { wch: 26 }, { wch: 28 },
    { wch: 32 }, { wch: 10 }, { wch: 10 }, { wch: 14 }
  ];

  XLSX.utils.book_append_sheet(wb, wsSchemes, 'Schemes');
  XLSX.utils.book_append_sheet(wb, wsPartners, 'Partners');

  const today = new Date().toISOString().split('T')[0];
  XLSX.writeFile(wb, `UdyamSathi_Master_Data_${today}.xlsx`);
}

/**
 * Downloads a clean Blank/Sample .xlsx template for easy data entry
 */
export function downloadExcelTemplate() {
  const wb = XLSX.utils.book_new();

  const sampleSchemes = [
    {
      id: 'sample-up-scheme-01',
      name: 'Sample UP MSME Tool Support Scheme',
      name_hi: 'नमूना यूपी एमएसएमई योजना',
      agency: 'Dept. of MSME, Govt. of Uttar Pradesh',
      target_group: 'SC/ST, Women & Youth Micro-Enterprises',
      geography: 'Uttar Pradesh',
      applicable_states: 'Uttar Pradesh',
      benefit_type: 'subsidy',
      benefits_summary: '25% margin money subsidy up to ₹5 Lakhs for new manufacturing or service units.',
      max_amount: 500000,
      subsidy_percentage: '25% Capital Subsidy',
      collateral_required: 'No',
      rule_min_age: 18,
      rule_max_age: 50,
      rule_categories: 'SC, ST, OBC, Women',
      rule_gender: '',
      required_docs_summary: 'Identity Proof | UP Domicile Certificate | Udyam Registration | Project Report',
      official_url: 'https://diupmsme.upsdc.gov.in',
      source_guideline: 'Official UP MSME Policy Notification',
      last_verified_date: new Date().toISOString().split('T')[0],
      reviewer: 'Admin Excel Import',
      is_published: 'Yes'
    },
    {
      id: 'sample-punjab-scheme-01',
      name: 'Sample Punjab Agro-Dairy Subsidy Scheme',
      name_hi: 'नमूना पंजाब कृषि-डेयरी योजना',
      agency: 'Dept. of Industries & Commerce, Punjab',
      target_group: 'Small Entrepreneurs & SC/Women in Punjab',
      geography: 'Punjab',
      applicable_states: 'Punjab',
      benefit_type: 'loan',
      benefits_summary: 'Concessional term loan up to ₹10 Lakhs with 5% annual interest subvention.',
      max_amount: 1000000,
      subsidy_percentage: '5% p.a. Interest Subsidy',
      collateral_required: 'No',
      rule_min_age: 18,
      rule_max_age: '',
      rule_categories: '',
      rule_gender: '',
      required_docs_summary: 'Punjab Residence Certificate | Udyam Registration | Bank Quotation',
      official_url: 'https://pbindustries.gov.in',
      source_guideline: 'Punjab IBDP Circular',
      last_verified_date: new Date().toISOString().split('T')[0],
      reviewer: 'Admin Excel Import',
      is_published: 'Yes'
    }
  ];

  const samplePartners = [
    {
      id: 'part-custom-01',
      name: 'District Industries Centre (DIC) Agra',
      type: 'District Industries Centre (DIC)',
      state: 'Uttar Pradesh',
      district: 'Agra',
      pincode: '282002',
      address: 'Nunhai Industrial Estate, Agra, Uttar Pradesh',
      phone: '0562-2280140',
      email: 'dic-agra@up.gov.in',
      website: 'https://diupmsme.upsdc.gov.in',
      schemes_handled: 'up-odop-margin-money, pmegp, pm-vishwakarma',
      lat: 27.1972,
      lng: 78.0421,
      verified_date: new Date().toISOString().split('T')[0]
    }
  ];

  const wsS = XLSX.utils.json_to_sheet(sampleSchemes);
  const wsP = XLSX.utils.json_to_sheet(samplePartners);

  XLSX.utils.book_append_sheet(wb, wsS, 'Schemes');
  XLSX.utils.book_append_sheet(wb, wsP, 'Partners');
  XLSX.writeFile(wb, 'UdyamSathi_Upload_Template.xlsx');
}

/**
 * Parses a human-edited Excel/CSV file and merges/upserts into Schemes and Partners
 */
export async function parseExcelWorkbook(file, existingSchemes = [], existingPartners = []) {
  const buffer = await file.arrayBuffer();
  const wb = XLSX.read(buffer, { type: 'array' });

  let mergedSchemes = [...existingSchemes];
  let mergedPartners = [...existingPartners];
  let addedSchemes = 0;
  let updatedSchemes = 0;
  let addedPartners = 0;
  let updatedPartners = 0;

  // Helper to convert one Excel row back to a verified Scheme object
  const parseSchemeRow = (row) => {
    const rawName = String(row.name || row['Scheme Name'] || '').trim();
    if (!rawName) return null;

    const rawId = String(row.id || '').trim() ||
      rawName.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

    const existing = existingSchemes.find(s => s.id === rawId || s.name.toLowerCase() === rawName.toLowerCase());

    // Parse applicableStates ("All" or empty => undefined = Common Central Scheme)
    const rawStates = String(row.applicable_states || '').trim();
    let applicableStates;
    if (rawStates && rawStates.toLowerCase() !== 'all' && rawStates.toLowerCase() !== 'national') {
      applicableStates = rawStates.split(',').map(s => s.trim()).filter(Boolean);
    }

    // Build deterministic rules cleanly from Excel columns
    const builtRules = [];
    if (applicableStates && applicableStates.length === 1) {
      builtRules.push({
        field: 'state',
        operator: 'equals',
        value: applicableStates[0],
        ruleDescription: `Applicant unit must be located in ${applicableStates[0]}`,
        guidelineQuote: `${row.source_guideline || rawName}: Applicable in ${applicableStates[0]}.`
      });
    } else if (applicableStates && applicableStates.length > 1) {
      builtRules.push({
        field: 'state',
        operator: 'in',
        value: applicableStates,
        ruleDescription: `Applicant unit must be in [${applicableStates.join(', ')}]`,
        guidelineQuote: `${row.source_guideline || rawName}: Applicable in ${applicableStates.join(', ')}.`
      });
    }

    const minAge = Number(row.rule_min_age);
    const maxAge = Number(row.rule_max_age);
    if (minAge > 0 && maxAge > 0) {
      builtRules.push({
        field: 'age',
        operator: 'between',
        value: [minAge, maxAge],
        ruleDescription: `Applicant age between ${minAge} and ${maxAge} years`,
        guidelineQuote: `Eligibility age range: ${minAge} to ${maxAge} years.`
      });
    } else if (minAge > 0) {
      builtRules.push({
        field: 'age',
        operator: 'gte',
        value: minAge,
        ruleDescription: `Applicant must be at least ${minAge} years of age`,
        guidelineQuote: `Minimum eligible age: ${minAge} years.`
      });
    }

    const rawCats = String(row.rule_categories || '').trim();
    if (rawCats) {
      const catList = rawCats.split(',').map(c => c.trim()).filter(Boolean);
      if (catList.length > 0) {
        builtRules.push({
          field: 'social_category',
          operator: 'in',
          value: catList,
          ruleDescription: `Applicable for ${catList.join(', ')} categories`,
          guidelineQuote: `Target category criteria: ${catList.join(', ')}.`
        });
      }
    }

    const rawGender = String(row.rule_gender || '').trim().toLowerCase();
    if (rawGender) {
      const gList = rawGender.split(',').map(g => g.trim()).filter(Boolean);
      if (gList.length > 0) {
        builtRules.push({
          field: 'gender',
          operator: 'in',
          value: gList,
          ruleDescription: `Applicable for ${gList.join(', ')} applicants`,
          guidelineQuote: `Gender eligibility criterion: ${gList.join(', ')}.`
        });
      }
    }

    // Parse required documents from pipe-separated string if supplied
    const rawDocs = String(row.required_docs_summary || '').trim();
    let required_documents = existing?.required_documents || [];
    if (rawDocs && (!existing || rawDocs !== (existing.required_documents || []).map(d => d.name).join(' | '))) {
      required_documents = rawDocs.split('|').map((docName, idx) => ({
        id: `doc_${rawId}_${idx + 1}`,
        name: docName.trim(),
        detail: `Required verification document for ${rawName}`,
        where_to_get: 'Nearest CSC / Tehsil / E-District Portal'
      })).filter(d => d.name);
    }

    const isCollateral = String(row.collateral_required || '').toLowerCase() === 'yes' || row.collateral_required === true;
    const isPublished = String(row.is_published ?? 'yes').toLowerCase() !== 'no' && row.is_published !== false;

    const validTypes = ['loan', 'subsidy', 'training', 'guarantee', 'market'];
    const rawType = String(row.benefit_type || existing?.benefit_type || 'loan').toLowerCase().trim();
    const benefit_type = validTypes.includes(rawType) ? rawType : 'loan';

    return {
      ...(existing || {}),
      id: existing?.id || rawId,
      name: rawName,
      name_hi: row.name_hi !== undefined ? String(row.name_hi) : (existing?.name_hi || ''),
      agency: String(row.agency || existing?.agency || 'Government Agency'),
      target_group: String(row.target_group || existing?.target_group || 'Micro & Marginalized Entrepreneurs'),
      geography: String(row.geography || existing?.geography || (applicableStates ? applicableStates.join(', ') : 'National')),
      ...(applicableStates ? { applicableStates } : {}),
      benefit_type,
      benefits_summary: String(row.benefits_summary || existing?.benefits_summary || ''),
      max_amount: Number(row.max_amount) || existing?.max_amount || 0,
      subsidy_percentage: String(row.subsidy_percentage ?? existing?.subsidy_percentage ?? ''),
      collateral_required: isCollateral,
      rules: existing?.rules?.length > 0 && builtRules.length === 0 ? existing.rules : (builtRules.length > 0 ? builtRules : existing?.rules || []),
      required_documents,
      application_steps: existing?.application_steps || [
        `Visit official portal ${row.official_url || 'myscheme.gov.in'} or nearest DIC.`,
        'Submit profile details and upload required documents.',
        'Track application verification with Nodal Officer / Bank Branch.'
      ],
      official_url: String(row.official_url || existing?.official_url || 'https://www.myscheme.gov.in'),
      source_guideline: String(row.source_guideline || existing?.source_guideline || 'Imported via Admin Excel Sheet'),
      last_verified_date: String(row.last_verified_date || new Date().toISOString().split('T')[0]),
      reviewer: String(row.reviewer || 'Excel Bulk Upload'),
      is_published: isPublished
    };
  };

  // Detect & Process Schemes sheet (or first sheet if it has scheme columns)
  const schemesSheetName = wb.SheetNames.find(n => n.toLowerCase().includes('scheme')) ||
    (wb.SheetNames.length > 0 ? wb.SheetNames[0] : null);

  if (schemesSheetName) {
    const rows = XLSX.utils.sheet_to_json(wb.Sheets[schemesSheetName]);
    // Verify sheet looks like schemes (has name & agency or benefits_summary)
    if (rows.length > 0 && (rows[0].benefits_summary !== undefined || rows[0].agency !== undefined || rows[0].name !== undefined) && !rows[0].pincode) {
      for (const r of rows) {
        const parsed = parseSchemeRow(r);
        if (!parsed) continue;
        const idx = mergedSchemes.findIndex(s => s.id === parsed.id);
        if (idx >= 0) {
          mergedSchemes[idx] = parsed;
          updatedSchemes++;
        } else {
          mergedSchemes.unshift(parsed);
          addedSchemes++;
        }
      }
    }
  }

  // Detect & Process Partners sheet
  const partnersSheetName = wb.SheetNames.find(n => n.toLowerCase().includes('partner')) ||
    wb.SheetNames.find(n => {
      const first = XLSX.utils.sheet_to_json(wb.Sheets[n])[0];
      return first && (first.pincode !== undefined || first.district !== undefined);
    });

  if (partnersSheetName) {
    const pRows = XLSX.utils.sheet_to_json(wb.Sheets[partnersSheetName]);
    for (const r of pRows) {
      const pName = String(r.name || '').trim();
      if (!pName) continue;
      const pId = String(r.id || '').trim() || `part-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
      const parsedPartner = {
        id: pId,
        name: pName,
        type: String(r.type || 'District Industries Centre (DIC)'),
        state: String(r.state || 'Uttar Pradesh'),
        district: String(r.district || ''),
        pincode: String(r.pincode || ''),
        address: String(r.address || ''),
        phone: String(r.phone || ''),
        email: String(r.email || ''),
        website: String(r.website || ''),
        schemes_handled: String(r.schemes_handled || '').split(',').map(s => s.trim()).filter(Boolean),
        lat: Number(r.lat) || undefined,
        lng: Number(r.lng) || undefined,
        verified_date: String(r.verified_date || new Date().toISOString().split('T')[0]),
        source: 'Excel Import'
      };
      const idx = mergedPartners.findIndex(p => p.id === parsedPartner.id);
      if (idx >= 0) {
        mergedPartners[idx] = parsedPartner;
        updatedPartners++;
      } else {
        mergedPartners.push(parsedPartner);
        addedPartners++;
      }
    }
  }

  return {
    mergedSchemes,
    mergedPartners,
    addedSchemes,
    updatedSchemes,
    addedPartners,
    updatedPartners
  };
}
