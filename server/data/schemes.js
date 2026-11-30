export const INITIAL_SCHEMES = [
  {
    id: "stand-up-india",
    name: "Stand-Up India Scheme",
    name_hi: "स्टैंड-अप इंडिया योजना",
    agency: "Department of Financial Services, Ministry of Finance",
    target_group: "SC, ST, and Women Entrepreneurs for Greenfield Enterprises",
    geography: "National",
    benefit_type: "loan",
    benefits_summary: "Bank loans between ₹10 Lakhs and ₹1 Crore for setting up a greenfield (new) enterprise in manufacturing, services, agri-allied, or trading.",
    max_amount: 10000000,
    subsidy_percentage: "Margin money up to 15% (can be converged with eligible state subsidies)",
    collateral_required: false,
    rules: [
      {
        field: "social_category_or_gender",
        operator: "custom_sc_st_or_women",
        value: { social_category: ["SC", "ST"], gender: ["female"] },
        ruleDescription: "Applicant must be either SC/ST OR a Woman entrepreneur (or non-individual enterprise with >= 51% shareholding by SC/ST/Woman)",
        guidelineQuote: "Stand-Up India Guidelines Sec 2.1: Loans to at least one Scheduled Caste (SC) or Scheduled Tribe (ST) borrower and at least one woman borrower per bank branch."
      },
      {
        field: "business_stage",
        operator: "in",
        value: ["new", "idea"],
        ruleDescription: "Enterprise must be Greenfield (first time venture in manufacturing, services, trading or agri-allied)",
        guidelineQuote: "Stand-Up India Guidelines Sec 2.2: The enterprise must be a greenfield project (first time venture of the beneficiary in the relevant sector)."
      },
      {
        field: "age",
        operator: "gte",
        value: 18,
        ruleDescription: "Applicant must be at least 18 years of age",
        guidelineQuote: "Sec 2.3: Borrower should be above 18 years of age."
      },
      {
        field: "existing_default",
        operator: "equals",
        value: false,
        ruleDescription: "Borrower should not be in default to any bank or financial institution",
        guidelineQuote: "Sec 2.4: The borrower should not be in default to any bank/financial institution."
      }
    ],
    required_documents: [
      { id: "id_proof", name: "Proof of Identity", detail: "Voter ID / Driving License / Passport / PAN Card", where_to_get: "Issued by respective government authorities" },
      { id: "address_proof", name: "Proof of Residence", detail: "Electricity Bill / Ration Card / Domicile Certificate", where_to_get: "Local municipal / revenue office" },
      { id: "caste_cert", name: "Caste Certificate (for SC/ST applicants)", detail: "Valid certificate issued by competent authority (SDM/Tehsildar)", where_to_get: "Tehsil or State E-District Portal" },
      { id: "project_report", name: "Detailed Project Report (DPR)", detail: "Projected financial statements, balance sheet, machine quotations", where_to_get: "Can be prepared with District Industries Centre (DIC) or CA" },
      { id: "udyam_reg", name: "Udyam Registration Certificate", detail: "Free online MSME registration", where_to_get: "Official portal udyamregistration.gov.in (free, no fee)" },
      { id: "bank_statement", name: "Last 6 Months Bank Statement", detail: "Savings / Current account statements", where_to_get: "Your existing bank branch or net banking" }
    ],
    application_steps: [
      "Access the Stand-Up India official portal (standupmitra.in).",
      "Register as 'Borrower' and choose Handholding Support if DPR is not ready.",
      "Fill online application form and upload mandatory KYC, category proof, and project report.",
      "Application is routed to your preferred scheduled commercial bank branch.",
      "Branch manager reviews DPR, conducts interview, and sanctions loan under Credit Guarantee scheme."
    ],
    official_url: "https://www.standupmitra.in",
    source_guideline: "Stand-Up India Scheme Guidelines (DFS, MoF, GoI, revised 2021)",
    source_date: "2021-03-22",
    last_verified_date: "2026-10-15",
    reviewer: "Prof. R. Sengupta (Faculty Advisory Panel)",
    uncertainties: "Non-individual enterprises need documented proof of at least 51% shareholding by SC/ST or woman promoter.",
    is_published: true
  },
  {
    id: "pm-vishwakarma",
    name: "PM Vishwakarma Scheme",
    name_hi: "पीएम विश्वकर्मा योजना",
    agency: "Ministry of Micro, Small and Medium Enterprises (MoMSME)",
    target_group: "Artisans and Craftspeople working with hands and tools in 18 traditional trades",
    geography: "National",
    benefit_type: "training",
    benefits_summary: "Recognition as Vishwakarma with ID card, ₹15,000 modern toolkit grant, basic skill training (₹500/day stipend), and collateral-free enterprise loan up to ₹3 Lakhs at concessional 5% interest.",
    max_amount: 300000,
    subsidy_percentage: "₹15,000 100% grant for toolkits + 8% Interest Subvention by MoMSME",
    collateral_required: false,
    rules: [
      {
        field: "is_artisan",
        operator: "equals",
        value: true,
        ruleDescription: "Must be engaged in one of the 18 specified traditional family-based crafts/trades (carpenter, blacksmith, potter, tailor, cobbler, weaver, etc.)",
        guidelineQuote: "PM Vishwakarma Guidelines Sec 3.1: Artisan or craftsperson working with hands and tools engaged in one of 18 trades on self-employment basis."
      },
      {
        field: "age",
        operator: "gte",
        value: 18,
        ruleDescription: "Minimum age of 18 years on the date of registration",
        guidelineQuote: "Sec 3.2: The minimum age of the beneficiary should be 18 years."
      },
      {
        field: "family_restriction",
        operator: "equals",
        value: true,
        ruleDescription: "Benefit restricted to one member per family (husband, wife and unmarried children)",
        guidelineQuote: "Sec 3.3: The benefit of the scheme shall be restricted to one member of the family."
      },
      {
        field: "government_service",
        operator: "equals",
        value: false,
        ruleDescription: "Beneficiary or family member should not be in government service",
        guidelineQuote: "Sec 3.4: Person in government service and their family members are not eligible."
      }
    ],
    required_documents: [
      { id: "aadhaar", name: "Aadhaar Card", detail: "Linked with active mobile number for biometric authentication", where_to_get: "UIDAI Enrollment Center" },
      { id: "ration_card", name: "Ration Card / Family Proof", detail: "Proof of family composition to ensure single member rule", where_to_get: "State Food & Civil Supplies Department" },
      { id: "bank_passbook", name: "Bank Account Passbook", detail: "Active bank account linked with Aadhaar (DBT-enabled)", where_to_get: "Any commercial or rural bank" },
      { id: "trade_declaration", name: "Self-Declaration of Trade", detail: "Declaration of practicing one of 18 traditional artisanal crafts", where_to_get: "Filled online at CSC center" }
    ],
    application_steps: [
      "Visit any nearby Common Service Centre (CSC) with Aadhaar and mobile phone.",
      "Undergo biometric authentication and complete online registration on pmvishwakarma.gov.in.",
      "Three-tier verification: Gram Panchayat / Urban Local Body verification -> District Implementation Committee -> Screening Committee.",
      "Receive digital PM Vishwakarma Certificate & ID card.",
      "Undergo 5-7 days basic skill training (with ₹500/day stipend), receive ₹15,000 digital voucher for toolkits, and apply for Tranche 1 loan (up to ₹1 Lakh)."
    ],
    official_url: "https://pmvishwakarma.gov.in",
    source_guideline: "PM Vishwakarma Operational Guidelines (MoMSME, MoSD&E, MoF 2023)",
    source_date: "2023-09-17",
    last_verified_date: "2026-10-20",
    reviewer: "M. K. Sharma (Senior Technical Officer, MSME-DFO)",
    uncertainties: "Requires physical verification by local Gram Pradhan or Nagar Palika officer.",
    is_published: true
  },
  {
    id: "pmegp",
    name: "Prime Minister's Employment Generation Programme (PMEGP)",
    name_hi: "प्रधानमंत्री रोजगार सृजन कार्यक्रम (PMEGP)",
    agency: "Khadi and Village Industries Commission (KVIC), MoMSME",
    target_group: "Micro-enterprises in manufacturing and service sectors (special category subsidy for SC, ST, OBC, Women, Minorities, Divyangjan, NER)",
    geography: "National",
    benefit_type: "subsidy",
    benefits_summary: "Bank-financed credit-linked subsidy. Up to ₹50 Lakhs for manufacturing units and ₹20 Lakhs for service units. Special category subsidy of 35% in rural areas and 25% in urban areas.",
    max_amount: 5000000,
    subsidy_percentage: "25% to 35% margin money subsidy for marginalized categories",
    collateral_required: false,
    rules: [
      {
        field: "age",
        operator: "gte",
        value: 18,
        ruleDescription: "Applicant must be at least 18 years old",
        guidelineQuote: "PMEGP Guidelines Clause 3.1: Any individual above 18 years of age."
      },
      {
        field: "business_stage",
        operator: "in",
        value: ["new", "idea"],
        ruleDescription: "Only new projects are eligible for assistance under PMEGP-1",
        guidelineQuote: "Clause 3.2: Only new projects are considered for sanction under PMEGP."
      },
      {
        field: "education_for_high_cost",
        operator: "custom_pmegp_education",
        value: { min_cost_manufacturing: 1000000, min_cost_service: 500000, required_pass: "8th_std" },
        ruleDescription: "For projects costing above ₹10 Lakh in manufacturing or ₹5 Lakh in service, 8th standard pass is required",
        guidelineQuote: "Clause 3.3: VIIIth pass for projects above ₹10 lakh in manufacturing and ₹5 lakh in service."
      }
    ],
    required_documents: [
      { id: "id_proof", name: "Aadhaar / Voter ID", detail: "Government identity verification", where_to_get: "Respective issuer" },
      { id: "caste_cert", name: "Special Category Certificate", detail: "SC/ST/OBC/Minority/Divyangjan/Ex-Servicemen proof for 35% subsidy rate", where_to_get: "Competent Revenue Authority (SDM/Tehsildar)" },
      { id: "rural_cert", name: "Rural Area Certificate", detail: "Certificate from Sarpanch/Block Development Officer confirming rural address", where_to_get: "Gram Panchayat / BDO office" },
      { id: "ed_cert", name: "8th Standard Pass Certificate", detail: "Required if project cost exceeds ₹10 Lakh (mfg) or ₹5 Lakh (svc)", where_to_get: "School or State Education Board" },
      { id: "dpr", name: "Project Report / Summary", detail: "Breakdown of capital expenditure and working capital requirements", where_to_get: "KVIC portal downloadable templates or DIC" },
      { id: "edp_cert", name: "EDP Training Certificate", detail: "Entrepreneurship Development Programme certificate (can be completed online after in-principle sanction)", where_to_get: "kviconline.gov.in EDP portal" }
    ],
    application_steps: [
      "Apply online on KVIC portal: kviconline.gov.in/pmegpeportal.",
      "Select implementing agency: DIC (District Industries Centre), KVIC, or KVIB.",
      "Submit applicant profile, DPR cost breakdown, and upload category/educational documents.",
      "District Level Task Force Committee (DLTFC) scrutinizes application and forwards to selected bank branch.",
      "Bank sanctions loan, releases capital, and margin money subsidy is held in TDR for 3 years before final adjustment."
    ],
    official_url: "https://www.kviconline.gov.in/pmegpeportal",
    source_guideline: "PMEGP Comprehensive Operational Guidelines 2022 (MoMSME)",
    source_date: "2022-05-13",
    last_verified_date: "2026-10-18",
    reviewer: "Dr. Ananya Roy (Lead Researcher)",
    uncertainties: "Subsidy release depends on physical verification of the unit after 2 years of commercial operations.",
    is_published: true
  },
  {
    id: "pmmy-mudra",
    name: "Pradhan Mantri MUDRA Yojana (PMMY)",
    name_hi: "प्रधानमंत्री मुद्रा योजना (PMMY)",
    agency: "MUDRA Ltd / Department of Financial Services, MoF",
    target_group: "Non-corporate, non-farm small/micro enterprises and artisans",
    geography: "National",
    benefit_type: "loan",
    benefits_summary: "Collateral-free institutional credit up to ₹20 Lakhs across 4 categories: Shishu (up to ₹50,000), Kishore (₹50,000 to ₹5 Lakhs), Tarun (₹5 Lakhs to ₹10 Lakhs), and Tarun Plus (₹10 Lakhs to ₹20 Lakhs for past repayers).",
    max_amount: 2000000,
    subsidy_percentage: "No upfront capital subsidy; 2% interest subvention for prompt repayers under Shishu loans",
    collateral_required: false,
    rules: [
      {
        field: "business_type",
        operator: "not_in",
        value: ["corporate", "large_enterprise"],
        ruleDescription: "Must be a non-corporate, non-farm small or micro enterprise (proprietorship, partnership, small shop, artisan)",
        guidelineQuote: "PMMY Guidelines Sec 1: Any Indian citizen who has a business plan for non-farm income generating micro activities."
      },
      {
        field: "existing_default",
        operator: "equals",
        value: false,
        ruleDescription: "No existing bad credit history or willful default",
        guidelineQuote: "Sec 2.2: The applicant should not be a defaulter to any bank or financial institution."
      }
    ],
    required_documents: [
      { id: "id_proof", name: "Proof of Identity", detail: "Aadhaar / Voter ID / PAN Card", where_to_get: "Government portal" },
      { id: "address_proof", name: "Proof of Business & Residence Address", detail: "Electricity bill, lease agreement or trade license", where_to_get: "Local authority" },
      { id: "applicant_photo", name: "Passport-size Photographs", detail: "Two recent color photographs", where_to_get: "Applicant" },
      { id: "quotations", name: "Quotation of Machinery / Items", detail: "Pro-forma invoice of machinery or stock to be purchased", where_to_get: "Machinery supplier or vendor" },
      { id: "udyam_cert", name: "Udyam Registration", detail: "Recommended for faster processing", where_to_get: "udyamregistration.gov.in" }
    ],
    application_steps: [
      "Prepare business proposal and quotations for equipment/inventory.",
      "Apply online on Udyamimitra portal (udyamimitra.in) or visit any Public Sector Bank, Regional Rural Bank (RRB), or Micro Finance Institution (MFI).",
      "Submit standard MUDRA application form with identity and business proofs.",
      "No collateral or third-party guarantee required (backed by Credit Guarantee Fund for Micro Units - CGFMU).",
      "Loan is disbursed with a MUDRA Debit Card for working capital drawings."
    ],
    official_url: "https://www.mudra.org.in",
    source_guideline: "MUDRA Operational Manual (DFS, MoF, updated Union Budget 2024 for ₹20L limit)",
    source_date: "2024-07-23",
    last_verified_date: "2026-10-25",
    reviewer: "Prof. R. Sengupta",
    uncertainties: "Tarun Plus tier (₹10L-₹20L) strictly requires past track record of successful repayment under Tarun tier.",
    is_published: true
  },
  {
    id: "cgtmse",
    name: "Credit Guarantee Fund Trust for Micro & Small Enterprises (CGTMSE)",
    name_hi: "क्रेडिट गारंटी फंड ट्रस्ट (CGTMSE)",
    agency: "MoMSME and SIDBI",
    target_group: "New and existing Micro and Small Enterprises requiring collateral-free bank credit",
    geography: "National",
    benefit_type: "guarantee",
    benefits_summary: "Government credit guarantee coverage up to ₹5 Crore without third-party collateral. Guarantee coverage up to 85% for SC/ST and Women entrepreneurs, and micro-enterprises up to ₹5 Lakhs.",
    max_amount: 50000000,
    subsidy_percentage: "Guarantee fee discount of 10% for Women, SC/ST, Divyangjan, and ZED certified units",
    collateral_required: false,
    rules: [
      {
        field: "business_size",
        operator: "in",
        value: ["micro", "small"],
        ruleDescription: "Enterprise must qualify as Micro or Small enterprise under MSMED Act definition",
        guidelineQuote: "CGTMSE Scheme Clause 2: Only Micro and Small Enterprises are eligible for credit guarantee coverage."
      },
      {
        field: "udyam_registered",
        operator: "equals",
        value: true,
        ruleDescription: "Mandatory Udyam Registration certificate",
        guidelineQuote: "Circular No. 214/2023: Mandatory Udyam Registration for all loans covered under CGTMSE."
      }
    ],
    required_documents: [
      { id: "udyam_cert", name: "Udyam Registration Certificate", detail: "Mandatory proof of MSME category", where_to_get: "udyamregistration.gov.in" },
      { id: "dpr", name: "Detailed Project Report / Financials", detail: "Audited balance sheet or estimated cash flows", where_to_get: "Chartered Accountant / Consultant" },
      { id: "it_returns", name: "ITR / GST Returns", detail: "Last 1-2 years returns (for existing units)", where_to_get: "GST / Income Tax Portal" },
      { id: "kyc_docs", name: "Promoter KYC", detail: "PAN, Aadhaar and partnership deed / company MOA", where_to_get: "Registrar / Authority" }
    ],
    application_steps: [
      "Approach any Member Lending Institution (Public/Private Bank, RRB, SIDBI, NBFC).",
      "Submit loan request for term loan or working capital without offering collateral security.",
      "Lender evaluates creditworthiness and applies directly to CGTMSE online portal for credit guarantee coverage.",
      "CGTMSE approves guarantee coverage electronically.",
      "Bank disburses credit; guarantee fee is paid annually."
    ],
    official_url: "https://www.cgtmse.in",
    source_guideline: "CGTMSE Operational Framework (Circular No. 222/2024)",
    source_date: "2024-04-01",
    last_verified_date: "2026-10-12",
    reviewer: "M. K. Sharma (MSME-DFO)",
    uncertainties: "Lending bank retains discretion on commercial viability; CGTMSE covers default risk up to 85%.",
    is_published: true
  },
  {
    id: "pmfme",
    name: "PM Formalisation of Micro Food Processing Enterprises (PMFME)",
    name_hi: "पीएम फॉर्मलाइजेशन ऑफ माइक्रो फूड प्रोसेसिंग (PMFME)",
    agency: "Ministry of Food Processing Industries (MoFPI)",
    target_group: "Individual micro food processing units, FPOs, SHGs, and Producer Cooperatives",
    geography: "National (One District One Product - ODOP focus)",
    benefit_type: "subsidy",
    benefits_summary: "Credit-linked capital subsidy at 35% of eligible project cost with maximum ceiling of ₹10 Lakhs per unit. Seed capital of ₹40,000 per member for SHGs.",
    max_amount: 1000000,
    subsidy_percentage: "35% credit-linked capital subsidy (max ₹10 Lakh)",
    collateral_required: false,
    rules: [
      {
        field: "sector",
        operator: "equals",
        value: "food_processing",
        ruleDescription: "Enterprise must be engaged in food processing activities (e.g. bakery, pickles, spices, dairy, flour mill, edible oil, fruits/veg processing)",
        guidelineQuote: "PMFME Guidelines Sec 4.1: Existing micro food processing units or new units under ODOP."
      },
      {
        field: "ownership",
        operator: "in",
        value: ["individual", "shg", "fpo", "partnership"],
        ruleDescription: "Ownership type: Individual entrepreneur, SHG member, or FPO cooperative",
        guidelineQuote: "Sec 4.2: Eligible entities include Individual entrepreneurs and Self Help Groups."
      },
      {
        field: "age",
        operator: "gte",
        value: 18,
        ruleDescription: "Applicant must be at least 18 years of age",
        guidelineQuote: "Sec 4.3: Beneficiary must be at least 18 years old."
      }
    ],
    required_documents: [
      { id: "id_proof", name: "Aadhaar Card & PAN", detail: "Identity proof of proprietor/partner", where_to_get: "Government Authority" },
      { id: "udyam_cert", name: "Udyam Registration", detail: "Proof of micro enterprise", where_to_get: "udyamregistration.gov.in" },
      { id: "fssai_cert", name: "FSSAI Food License / Registration", detail: "Food safety registration (can be obtained during incubation)", where_to_get: "foscos.fssai.gov.in" },
      { id: "project_quotation", name: "Food Processing Machinery Quotations", detail: "Price quote for packaging/processing equipment", where_to_get: "Certified food machinery supplier" },
      { id: "bank_account", name: "Bank Passbook & DPR", detail: "Account details for credit disbursement", where_to_get: "Bank branch" }
    ],
    application_steps: [
      "Access the national PMFME portal: pmfme.mofpi.gov.in.",
      "Register individual profile and select District ODOP or non-ODOP activity.",
      "Get handholding from District Resource Person (DRP) appointed by State Nodal Agency.",
      "DRP assists in preparing DPR and submitting application directly to selected bank.",
      "Bank sanctions loan and 35% subsidy is transferred to applicant's subsidy reserve account."
    ],
    official_url: "https://pmfme.mofpi.gov.in",
    source_guideline: "PMFME Scheme Guidelines (MoFPI, revised guidelines)",
    source_date: "2023-08-01",
    last_verified_date: "2026-10-10",
    reviewer: "Dr. Ananya Roy",
    uncertainties: "Preference given to One District One Product (ODOP) products, though non-ODOP units are also accepted.",
    is_published: true
  },
  {
    id: "nsfdc-term-loan",
    name: "NSFDC Term Loan & Mahila Samriddhi Yojana",
    name_hi: "एनएसएफडीसी मियादी ऋण एवं महिला समृद्धि योजना",
    agency: "National Scheduled Castes Finance and Development Corporation (MoSJE)",
    target_group: "Scheduled Caste (SC) entrepreneurs and women from SC families",
    geography: "National",
    benefit_type: "loan",
    benefits_summary: "Concessional loans up to ₹50 Lakhs for viable income generating projects. Mahila Samriddhi Yojana provides micro-finance up to ₹1,40,000 at only 4% annual interest rate for SC women.",
    max_amount: 5000000,
    subsidy_percentage: "Highly concessional interest rate of 4% to 6% p.a. + Unit cost subsidy up to ₹10,000 to ₹50,000 depending on state SCA convergence",
    collateral_required: false,
    rules: [
      {
        field: "social_category",
        operator: "equals",
        value: "SC",
        ruleDescription: "Applicant must belong to the Scheduled Caste (SC) community",
        guidelineQuote: "NSFDC Guidelines Sec 3: Beneficiary must belong to Scheduled Caste community."
      },
      {
        field: "annual_income",
        operator: "lte",
        value: 300000,
        ruleDescription: "Annual family income must not exceed ₹3,00,000 (both for rural and urban areas)",
        guidelineQuote: "NSFDC Policy 2023: Family income limit revised to ₹3.00 Lakh per annum."
      },
      {
        field: "age",
        operator: "between",
        value: [18, 65],
        ruleDescription: "Applicant age between 18 and 65 years",
        guidelineQuote: "Sec 3.2: Applicant should be between 18 and 65 years of age."
      }
    ],
    required_documents: [
      { id: "caste_cert", name: "SC Caste Certificate", detail: "Government issued Scheduled Caste certificate", where_to_get: "Tehsil / Revenue Department" },
      { id: "income_cert", name: "Family Income Certificate", detail: "Showing family income <= ₹3 Lakh/yr", where_to_get: "SDM/Tehsildar office" },
      { id: "id_proof", name: "Aadhaar Card & Voter ID", detail: "Personal identity and local address", where_to_get: "UIDAI" },
      { id: "business_proposal", name: "Business Project Proposal", detail: "Outline of proposed activity and asset requirements", where_to_get: "State Channelising Agency (SCA) office" }
    ],
    application_steps: [
      "Contact the State Channelising Agency (SCA) of NSFDC in your state (e.g. DSIDC in Delhi, Mahapreit in Maharashtra, APSCCFC in AP).",
      "Fill the NSFDC loan application form with caste and income certificates.",
      "SCA conducts interview/appraisal and sponsors the application to partner bank or disburses directly.",
      "Funds released with low-interest repayment tenure up to 5-10 years."
    ],
    official_url: "https://nsfdc.nic.in",
    source_guideline: "NSFDC Lending Policy & Guidelines (MoSJE, GoI)",
    source_date: "2023-11-15",
    last_verified_date: "2026-10-22",
    reviewer: "Prof. R. Sengupta",
    uncertainties: "Channelised through respective State SC Finance Corporations; processing time depends on state SCA batch cycles.",
    is_published: true
  },
  {
    id: "nbcfdc-scheme",
    name: "NBCFDC Term Loan & New Swarnima Scheme",
    name_hi: "एनबीसीएफडीसी मियादी ऋण एवं नई स्वर्णिमा योजना",
    agency: "National Backward Classes Finance & Development Corporation (MoSJE)",
    target_group: "Other Backward Classes (OBC) living below double the poverty line, with focus on women",
    geography: "National",
    benefit_type: "loan",
    benefits_summary: "Term loan up to ₹15 Lakhs at 6% p.a. for general OBC entrepreneurs, and New Swarnima Scheme provides up to ₹2 Lakhs at 5% p.a. specifically for OBC women entrepreneurs without requiring collateral.",
    max_amount: 1500000,
    subsidy_percentage: "Concessional interest rate of 5% p.a. (New Swarnima) and 6% (General Term Loan)",
    collateral_required: false,
    rules: [
      {
        field: "social_category",
        operator: "in",
        value: ["OBC"],
        ruleDescription: "Applicant must belong to an Other Backward Class notified in Central or State list",
        guidelineQuote: "NBCFDC Guidelines Sec 2: Members of Backward Classes as defined under relevant acts."
      },
      {
        field: "annual_income",
        operator: "lte",
        value: 300000,
        ruleDescription: "Annual family income must be ₹3,00,000 or below",
        guidelineQuote: "Income eligibility criteria: Annual family income up to ₹3,00,000."
      },
      {
        field: "age",
        operator: "between",
        value: [18, 60],
        ruleDescription: "Age between 18 and 60 years",
        guidelineQuote: "Sec 2.4: Age of borrower must be 18 to 60 years."
      }
    ],
    required_documents: [
      { id: "obc_cert", name: "OBC Caste Certificate", detail: "Valid non-creamy layer or state/central OBC certificate", where_to_get: "Sub-Divisional Magistrate (SDM) / Tehsildar" },
      { id: "income_cert", name: "Annual Income Certificate", detail: "Proving household income under ₹3 Lakhs", where_to_get: "Revenue authority" },
      { id: "aadhaar", name: "Aadhaar Card", detail: "Identity and KYC verification", where_to_get: "UIDAI" },
      { id: "bank_passbook", name: "Bank Account Details", detail: "Active savings account in scheduled bank", where_to_get: "Bank" }
    ],
    application_steps: [
      "Locate the State Channelising Agency (SCA) or Regional Rural Bank (RRB) tied up with NBCFDC.",
      "Submit application under New Swarnima (for women) or General Term Loan scheme.",
      "Attach OBC non-creamy layer certificate and income proof.",
      "Loan disbursed through SCA directly into entrepreneur's bank account with quarterly repayment terms."
    ],
    official_url: "https://nbcfdc.gov.in",
    source_guideline: "NBCFDC Lending Rules and Programmes Manual (MoSJE)",
    source_date: "2023-10-01",
    last_verified_date: "2026-10-14",
    reviewer: "Dr. Ananya Roy",
    uncertainties: "State Channelising Agency determines local quota allocations per district.",
    is_published: true
  },
  {
    id: "nmdfc-virasat",
    name: "NMDFC Virasat & Term Loan Scheme for Minorities",
    name_hi: "एनएमडीएफसी विरासत एवं मियादी ऋण योजना",
    agency: "National Minorities Development and Finance Corporation (Ministry of Minority Affairs)",
    target_group: "Notified Minorities (Muslims, Christians, Sikhs, Buddhists, Jains, Parsis) with preference to artisans",
    geography: "National",
    benefit_type: "loan",
    benefits_summary: "Concessional credit up to ₹10 Lakhs for artisanal craftspeople (Virasat Scheme) at 5% p.a. for men and 4% p.a. for women artisans; Term loans up to ₹30 Lakhs for general enterprises.",
    max_amount: 3000000,
    subsidy_percentage: "Highly subsidized 4% - 5% interest rate per annum",
    collateral_required: false,
    rules: [
      {
        field: "social_category",
        operator: "in",
        value: ["Minority"],
        ruleDescription: "Applicant must belong to one of the 6 notified national minority communities (Muslim, Christian, Sikh, Buddhist, Jain, Parsi)",
        guidelineQuote: "NMDFC Act Sec 2(c): Notified religious minority communities under NCM Act 1992."
      },
      {
        field: "annual_income",
        operator: "lte",
        value: 300000,
        ruleDescription: "Annual family income must not exceed ₹3,00,000 (Credit Line 1) or ₹8,00,000 (Credit Line 2)",
        guidelineQuote: "NMDFC Credit Policy: Credit Line 1 income ceiling ₹3.00 Lakh."
      },
      {
        field: "age",
        operator: "gte",
        value: 18,
        ruleDescription: "Minimum age of 18 years",
        guidelineQuote: "Borrower must have completed 18 years of age."
      }
    ],
    required_documents: [
      { id: "minority_cert", name: "Minority Community Certificate / Self-Declaration", detail: "Community certificate or sworn affidavit", where_to_get: "Notary / Tehsildar / Minority Welfare Officer" },
      { id: "income_cert", name: "Income Certificate", detail: "Income proof certified by competent revenue officer", where_to_get: "Tehsil Office" },
      { id: "aadhaar", name: "Aadhaar Card", detail: "Identity proof", where_to_get: "UIDAI" },
      { id: "artisan_id", name: "Pehchan Card / Artisan Proof (for Virasat)", detail: "DC Handicrafts card or skill certificate", where_to_get: "Development Commissioner (Handicrafts)" }
    ],
    application_steps: [
      "Submit application to State Channelising Agency (State Minority Financial Corporation) or partner RRB.",
      "Provide proof of minority community status and income certificate.",
      "For Virasat scheme, show proof of traditional craft engagement.",
      "Loan is sanctioned with repayment tenure of 5 years in quarterly installments."
    ],
    official_url: "https://nmdfc.org",
    source_guideline: "NMDFC Scheme Operational Manual 2023",
    source_date: "2023-07-19",
    last_verified_date: "2026-10-19",
    reviewer: "Prof. R. Sengupta",
    uncertainties: "Subject to annual fund allocation from Ministry of Minority Affairs to state SCAs.",
    is_published: true
  },
  {
    id: "nhfdc-divyangjan",
    name: "Divyangjan Swavalamban Yojana (NDFDC / NHFDC)",
    name_hi: "दिव्यांगजन स्वावलंबन योजना",
    agency: "National Divyangjan Finance and Development Corporation (DEPwD, MoSJE)",
    target_group: "Persons with Disabilities (PwD / Divyangjan) with 40% or more disability",
    geography: "National",
    benefit_type: "loan",
    benefits_summary: "Concessional loans up to ₹50 Lakhs for starting or expanding any viable business activity. Concessional interest rate between 5% and 8% with 1% additional rebate for women with disabilities.",
    max_amount: 5000000,
    subsidy_percentage: "Interest rebate of 1% for Women with Disabilities and 0.5% for timely repayment",
    collateral_required: false,
    rules: [
      {
        field: "disability_status",
        operator: "equals",
        value: true,
        ruleDescription: "Applicant must be a Person with Disability (Disability of 40% or more as certified by medical authority or UDID card)",
        guidelineQuote: "NDFDC Policy Sec 2.1: Any Indian citizen with 40% or more disability defined under RPwD Act 2016."
      },
      {
        field: "age",
        operator: "gte",
        value: 18,
        ruleDescription: "Minimum age of 18 years",
        guidelineQuote: "Sec 2.2: Age should be above 18 years."
      }
    ],
    required_documents: [
      { id: "udid_card", name: "UDID Card / Disability Certificate", detail: "Unique Disability ID card showing >= 40% disability", where_to_get: "swavlambancard.gov.in or District Medical Board" },
      { id: "id_proof", name: "Aadhaar Card", detail: "Proof of identity", where_to_get: "UIDAI" },
      { id: "residence_proof", name: "Proof of Residence", detail: "Voter card, electricity bill, or ration card", where_to_get: "Local municipal office" },
      { id: "project_cost", name: "Project Estimate / Quotation", detail: "Details of equipment, adaptive tools, or stock needed", where_to_get: "Vendor quotation" }
    ],
    application_steps: [
      "Obtain UDID card from swavlambancard.gov.in if not already possessed.",
      "Apply through State Channelising Agency (Department of Social Welfare / PwD Empowerment) or partner public sector banks.",
      "Submit business plan with required adaptive tooling adjustments.",
      "Loan sanctioned with moratorium period of up to 6 months."
    ],
    official_url: "https://www.nhfdc.nic.in",
    source_guideline: "Divyangjan Swavalamban Scheme Guidelines (NDFDC, 2023)",
    source_date: "2023-04-10",
    last_verified_date: "2026-10-11",
    reviewer: "M. K. Sharma (MSME-DFO)",
    uncertainties: "Requires UDID card or valid certificate from Government Medical Officer.",
    is_published: true
  },
  {
    id: "pm-svanidhi",
    name: "PM SVANidhi (Street Vendor's AtmaNirbhar Nidhi)",
    name_hi: "पीएम स्वनिधि योजना (स्ट्रीट वेंडर्स आत्मनिर्भर निधि)",
    agency: "Ministry of Housing and Urban Affairs (MoHUA)",
    target_group: "Street vendors, hawkers, thela-walas and peri-urban micro-entrepreneurs",
    geography: "National",
    benefit_type: "loan",
    benefits_summary: "Working capital micro-credit starting at ₹10,000 (1st tranche), ₹20,000 (2nd tranche), and up to ₹50,000 (3rd tranche). 7% interest subsidy credited directly to bank account on timely repayment, plus cashback up to ₹1,200/yr for digital transactions.",
    max_amount: 50000,
    subsidy_percentage: "7% Interest Subsidy + up to ₹1,200 annual digital cashback",
    collateral_required: false,
    rules: [
      {
        field: "business_type",
        operator: "in",
        value: ["street_vendor", "hawker", "artisan_retail", "micro_shop"],
        ruleDescription: "Applicant must be engaged in vending in urban or peri-urban areas on or before the qualifying date",
        guidelineQuote: "PM SVANidhi Sec 3: Street vendors vending in urban areas possessing Certificate of Vending / ID card / Letter of Recommendation."
      },
      {
        field: "age",
        operator: "gte",
        value: 18,
        ruleDescription: "Applicant must be 18 years of age or older",
        guidelineQuote: "Sec 3.2: Applicant should be 18 years or older."
      }
    ],
    required_documents: [
      { id: "aadhaar", name: "Aadhaar Card", detail: "Mandatory for KYC and DBT subvention", where_to_get: "UIDAI" },
      { id: "vending_proof", name: "Vending Certificate / LoR / Survey Slip", detail: "Certificate of Vending (CoV) or Letter of Recommendation (LoR) from Urban Local Body (ULB)", where_to_get: "Municipality / Nagar Palika / ULB Office" },
      { id: "bank_account", name: "Bank Account Details", detail: "Savings account linked with mobile and Aadhaar", where_to_get: "Any commercial or payment bank" }
    ],
    application_steps: [
      "Check name in Urban Local Body (ULB) vendor survey on pmsvanidhi.mohua.gov.in.",
      "If not surveyed, request Letter of Recommendation (LoR) from Town Vending Committee (TVC).",
      "Apply through PM SVANidhi mobile app or visit nearby CSC center with Aadhaar.",
      "Collateral-free loan disbursed directly to bank account within 7 to 10 days.",
      "Repay timely via UPI to unlock tranche 2 (₹20K) and tranche 3 (₹50K)."
    ],
    official_url: "https://pmsvanidhi.mohua.gov.in",
    source_guideline: "PM SVANidhi Scheme Operational Guidelines (MoHUA, GoI)",
    source_date: "2023-06-01",
    last_verified_date: "2026-10-24",
    reviewer: "Dr. Ananya Roy",
    uncertainties: "Requires proof of vending or Letter of Recommendation from local municipal town vending committee.",
    is_published: true
  },
  {
    id: "national-sc-st-hub",
    name: "National SC-ST Hub (NSSH) Schemes",
    name_hi: "राष्ट्रीय एससी-एसटी हब (NSSH) सहायता",
    agency: "National Small Industries Corporation (NSIC), MoMSME",
    target_group: "SC and ST entrepreneurs operating Micro and Small Enterprises",
    geography: "National",
    benefit_type: "subsidy",
    benefits_summary: "Special Credit Linked Capital Subsidy Scheme (SCLCSS) offering 25% capital subsidy (up to ₹25 Lakhs) for technology upgrade. 100% reimbursement of fee for single point registration, testing fees, and exhibition stall charges.",
    max_amount: 2500000,
    subsidy_percentage: "25% upfront capital subsidy (max ₹25 Lakhs) + 100% reimbursement of testing & registration fees",
    collateral_required: false,
    rules: [
      {
        field: "social_category",
        operator: "in",
        value: ["SC", "ST"],
        ruleDescription: "Promoter must belong to Scheduled Caste (SC) or Scheduled Tribe (ST)",
        guidelineQuote: "NSSH Guidelines Sec 2: SC/ST enterprises where 100% shareholding/proprietorship is held by SC/ST."
      },
      {
        field: "udyam_registered",
        operator: "equals",
        value: true,
        ruleDescription: "Mandatory valid Udyam Registration certificate",
        guidelineQuote: "Sec 2.2: The enterprise must have a valid Udyam Registration Number."
      }
    ],
    required_documents: [
      { id: "caste_cert", name: "SC/ST Caste Certificate", detail: "Issued by authorized revenue authority", where_to_get: "Tehsildar office" },
      { id: "udyam_cert", name: "Udyam Registration Certificate", detail: "Proving SC/ST enterprise classification", where_to_get: "udyamregistration.gov.in" },
      { id: "sanction_letter", name: "Bank Term Loan Sanction Letter", detail: "For purchase of plant & machinery under SCLCSS", where_to_get: "Lending Bank Branch" },
      { id: "machinery_invoice", name: "Machinery Invoices & Proof of Payment", detail: "Original tax invoices for eligible equipment", where_to_get: "Supplier" }
    ],
    application_steps: [
      "Obtain term loan from scheduled commercial bank for eligible new plant and machinery.",
      "Register on the National SC-ST Hub portal (scsthub.in).",
      "Upload bank sanction letter, plant and machinery invoices, and caste certificate.",
      "NSIC verifies documentation and releases 25% capital subsidy directly to the lending bank to reduce loan principal."
    ],
    official_url: "https://www.scsthub.in",
    source_guideline: "NSSH Scheme Guidelines & SCLCSS Manual (MoMSME)",
    source_date: "2023-01-20",
    last_verified_date: "2026-10-17",
    reviewer: "M. K. Sharma (MSME-DFO)",
    uncertainties: "Requires 100% ownership by SC/ST promoter for proprietorship/partnership, or minimum 51% for private limited.",
    is_published: true
  },
  {
    id: "day-nrlm-shg",
    name: "DAY-NRLM Self Help Group (SHG) Bank Linkage",
    name_hi: "दीनदयाल अंत्योदय योजना - एनआरएलएम (एसएचजी क्रेडिट लिंकेज)",
    agency: "Ministry of Rural Development (MoRD)",
    target_group: "Rural poor women organized into Self Help Groups (SHGs)",
    geography: "National (Rural)",
    benefit_type: "subsidy",
    benefits_summary: "Revolving Fund of ₹20,000 to ₹30,000, Community Investment Fund up to ₹1.5 Lakh per SHG, and collateral-free bank loans up to ₹20 Lakhs with Interest Subvention reducing interest rate to 7% p.a.",
    max_amount: 2000000,
    subsidy_percentage: "Interest Subvention bringing effective interest to 7% (additional 3% subvention on prompt repayment in 250 districts)",
    collateral_required: false,
    rules: [
      {
        field: "gender",
        operator: "equals",
        value: "female",
        ruleDescription: "Beneficiary must be a woman member of a registered rural Self Help Group (SHG)",
        guidelineQuote: "DAY-NRLM Guidelines Sec 3: Rural women organized into affinity-based Self Help Groups."
      },
      {
        field: "location_type",
        operator: "equals",
        value: "rural",
        ruleDescription: "Must be residing and operating in a rural area",
        guidelineQuote: "Sec 3.2: Scheme targets poor and vulnerable households in rural areas."
      }
    ],
    required_documents: [
      { id: "shg_passbook", name: "SHG Bank Passbook & Resolution", detail: "Group resolution signed by members approving the enterprise loan", where_to_get: "SHG meeting records" },
      { id: "aadhaar", name: "Aadhaar of Members", detail: "KYC documents of office bearers", where_to_get: "UIDAI" },
      { id: "panchasutra_cert", name: "Panchasutra Compliance Record", detail: "Proof of regular meetings, regular savings, regular inter-loaning, timely repayment, and book-keeping", where_to_get: "Village Organization (VO) / Cluster Level Federation (CLF)" }
    ],
    application_steps: [
      "Join or form a rural women's Self Help Group (SHG) under State Rural Livelihoods Mission (SRLM).",
      "Follow Panchasutra practices for 3-6 months to become eligible for Revolving Fund.",
      "Submit Micro-Credit Plan (MCP) through Village Organization to partner bank branch.",
      "Bank disburses credit limit; interest subvention is automatically credited to group account."
    ],
    official_url: "https://aajeevika.gov.in",
    source_guideline: "DAY-NRLM Master Circular on SHG Credit Linkage (RBI/FIDD/2023-24/103)",
    source_date: "2023-04-03",
    last_verified_date: "2026-10-16",
    reviewer: "Prof. R. Sengupta",
    uncertainties: "Requires group collective participation and active registration in NRLM MIS portal.",
    is_published: true
  },
  {
    id: "startup-india-seed-fund",
    name: "Startup India Seed Fund Scheme (SISFS)",
    name_hi: "स्टार्टअप इंडिया सीड फंड योजना (SISFS)",
    agency: "DPIIT, Ministry of Commerce and Industry",
    target_group: "Early-stage innovative startups incorporated not more than 2 years ago",
    geography: "National",
    benefit_type: "subsidy",
    benefits_summary: "Financial assistance up to ₹20 Lakhs as grant for proof of concept, prototype development, or product trials; and up to ₹50 Lakhs of investment through debt or convertible debentures for market-entry and commercialization.",
    max_amount: 5000000,
    subsidy_percentage: "Up to ₹20 Lakh 100% grant for prototype validation",
    collateral_required: false,
    rules: [
      {
        field: "dpiit_recognized",
        operator: "equals",
        value: true,
        ruleDescription: "Startup must be recognized by DPIIT with innovative business model",
        guidelineQuote: "SISFS Guidelines Sec 4.1: Startup recognized by DPIIT with business idea to develop a product or service with market fit."
      },
      {
        field: "enterprise_age_years",
        operator: "lte",
        value: 2,
        ruleDescription: "Must not have been incorporated more than 2 years prior to application",
        guidelineQuote: "Sec 4.2: Incorporated not more than 2 years ago at the time of application."
      },
      {
        field: "indian_promoter_stake",
        operator: "gte",
        value: 51,
        ruleDescription: "Indian promoter holding must be at least 51%",
        guidelineQuote: "Sec 4.3: Shareholding by Indian promoters should be at least 51%."
      }
    ],
    required_documents: [
      { id: "dpiit_cert", name: "DPIIT Recognition Certificate", detail: "Startup India recognition letter", where_to_get: "startupindia.gov.in" },
      { id: "pitch_deck", name: "Pitch Deck & Prototype Summary", detail: "Problem statement, innovative solution, target market, milestones", where_to_get: "Startup team" },
      { id: "coi_cert", name: "Certificate of Incorporation & MOA", detail: "Issued by Ministry of Corporate Affairs (MCA)", where_to_get: "mca.gov.in" },
      { id: "bank_account", name: "Current Bank Account Details", detail: "Company registered bank account", where_to_get: "Bank" }
    ],
    application_steps: [
      "Obtain DPIIT Recognition on startupindia.gov.in.",
      "Apply online on SISFS portal: seedfund.startupindia.gov.in.",
      "Select up to 3 approved incubators aligned with your sector.",
      "Incubator Seed Management Committee evaluates presentation and pitch deck.",
      "Selected startup receives milestone-based grant or convertible debt tranche."
    ],
    official_url: "https://seedfund.startupindia.gov.in",
    source_guideline: "Startup India Seed Fund Scheme Guidelines (DPIIT, revised)",
    source_date: "2023-05-18",
    last_verified_date: "2026-10-21",
    reviewer: "Dr. Ananya Roy",
    uncertainties: "Startups should not have received more than ₹10 Lakhs of monetary support under any other Central or State Government scheme (excluding prize money).",
    is_published: true
  },
  {
    id: "asic-mukhyamantri-udyami",
    name: "Mukhyamantri Udyami Yojana (State Model - Bihar/UP)",
    name_hi: "मुख्यमंत्री उद्यमी योजना (राज्य मॉडल)",
    agency: "Department of Industries, State Governments",
    target_group: "SC, ST, EBC (Extremely Backward Classes), Women, and Youth Entrepreneurs",
    geography: "State Specific (Bihar Model)",
    applicableStates: ["Bihar"],
    benefit_type: "subsidy",
    benefits_summary: "Total project assistance of ₹10 Lakhs: 50% grant/subsidy (₹5 Lakhs non-repayable) + 50% interest-free loan (₹5 Lakhs repayable in 84 monthly installments). Special 0% interest for women and SC/ST.",
    max_amount: 1000000,
    subsidy_percentage: "50% direct capital grant (₹5 Lakhs) + 0% interest loan on remaining 50%",
    collateral_required: false,
    rules: [
      {
        field: "education",
        operator: "in",
        value: ["12th_pass", "iti", "polytechnic", "diploma", "graduate"],
        ruleDescription: "Applicant must be 10+2 / Intermediate, ITI, Polytechnic diploma or graduate pass",
        guidelineQuote: "Mukhyamantri Udyami Guidelines Rule 4: Applicant must have passed 10+2, Intermediate, ITI or equivalent."
      },
      {
        field: "age",
        operator: "between",
        value: [18, 50],
        ruleDescription: "Applicant age between 18 and 50 years",
        guidelineQuote: "Rule 5: Age between 18 and 50 years on application date."
      },
      {
        field: "state_domicile",
        operator: "equals",
        value: true,
        ruleDescription: "Must be a permanent resident / domicile of the respective state",
        guidelineQuote: "Rule 3: Must be a permanent resident of the state with valid residential certificate."
      }
    ],
    required_documents: [
      { id: "domicile_cert", name: "State Residential / Domicile Certificate", detail: "Proving permanent residence in the state", where_to_get: "State RTPS / E-District portal" },
      { id: "caste_cert", name: "Caste Certificate", detail: "SC/ST/EBC certificate issued by Revenue Officer", where_to_get: "Tehsil" },
      { id: "education_cert", name: "10+2 / ITI / Diploma Marks Sheet", detail: "Proof of minimum educational qualification", where_to_get: "Respective board or institute" },
      { id: "pan_card", name: "Personal PAN Card", detail: "Mandatory for registration", where_to_get: "Income Tax Department" },
      { id: "cancelled_cheque", name: "Cancelled Cheque / Bank Statement", detail: "Personal savings account transitioning to current account", where_to_get: "Bank" }
    ],
    application_steps: [
      "Register on state industry portal (e.g. udyami.bihar.gov.in) during annual call for applications.",
      "Complete online form with choice of trade from 54 approved project profiles.",
      "Computerized randomized selection (lottery system) overseen by State Committee.",
      "Selected applicants undergo 2 weeks intensive entrepreneurship training with ₹25,000 allowance.",
      "Disbursement in 3 installments: First installment ₹1.5L for shed/setup, Second ₹2L for machinery, Third ₹1.5L balance."
    ],
    official_url: "https://udyami.bihar.gov.in",
    source_guideline: "Mukhyamantri Udyami Yojana Sankalp Notification",
    source_date: "2023-06-15",
    last_verified_date: "2026-10-15",
    reviewer: "M. K. Sharma (MSME-DFO)",
    uncertainties: "Application window opens periodically once or twice a year based on state budget allotments.",
    is_published: true
  },
  {
    id: "up-odop-margin-money",
    name: "UP One District One Product (ODOP) Margin Money Scheme",
    name_hi: "यूपी एक जनपद एक उत्पाद (ODOP) मार्जिन मनी योजना",
    agency: "Dept. of MSME & Export Promotion, Govt. of Uttar Pradesh",
    target_group: "Artisans, Manufacturers & SC/ST/Women Entrepreneurs in UP (75 Districts)",
    geography: "Uttar Pradesh",
    applicableStates: ["Uttar Pradesh"],
    benefit_type: "subsidy",
    benefits_summary: "Margin money subsidy up to ₹20 Lakhs (25% for projects up to ₹25L, 20% up to ₹50L, 10% up to ₹1.5Cr+) for setting up ODOP product manufacturing & processing units in Uttar Pradesh.",
    max_amount: 15000000,
    subsidy_percentage: "25% margin money subsidy up to ₹6.25L (or up to ₹20L for larger projects)",
    collateral_required: false,
    rules: [
      {
        field: "state",
        operator: "equals",
        value: "Uttar Pradesh",
        ruleDescription: "Project unit must be located in Uttar Pradesh under an approved district ODOP product",
        guidelineQuote: "UP ODOP Financing Scheme Sec 3.1: Applicable exclusively to enterprises established across the 75 districts of Uttar Pradesh."
      },
      {
        field: "age",
        operator: "gte",
        value: 18,
        ruleDescription: "Applicant must be at least 18 years of age",
        guidelineQuote: "UP ODOP Guidelines Sec 3.2: Minimum age of applicant is 18 years; no upper age ceiling."
      },
      {
        field: "sector",
        operator: "in",
        value: ["manufacturing", "handicraft", "artisan", "food_processing"],
        ruleDescription: "Activity must relate to manufacturing or artisan production notified under district ODOP list",
        guidelineQuote: "UP ODOP Guidelines Sec 2: Covers notified craft, textile, leather, pottery, food processing and agro-industrial products."
      }
    ],
    required_documents: [
      { id: "id_proof", name: "Identity & UP Residence Proof", detail: "Voter ID / Driving License / Domicile Certificate", where_to_get: "UP E-District Portal" },
      { id: "project_report", name: "Detailed Project Report (DPR)", detail: "Machinery quotation and ODOP category mapping", where_to_get: "District Industries Centre (DIC) UP" },
      { id: "caste_cert", name: "Caste / Special Category Certificate", detail: "For priority preference if SC/ST/OBC/Woman", where_to_get: "Tehsil / E-District UP" },
      { id: "udyam_reg", name: "Udyam Registration Certificate", detail: "Free online MSME registration", where_to_get: "udyamregistration.gov.in" }
    ],
    application_steps: [
      "Apply online via UP Directorate of Industries portal (diupmsme.upsdc.gov.in).",
      "Select your district's notified ODOP craft or product (e.g. Chikankari Lucknow, Brass Moradabad, Leather Kanpur).",
      "District Task Force Committee headed by DM/DIC reviews DPR and forwards to lending bank.",
      "Margin money subsidy locks for 2 years before permanent adjustment into loan account."
    ],
    official_url: "https://diupmsme.upsdc.gov.in",
    source_guideline: "UP MSME ODOP Margin Money Scheme Notification",
    source_date: "2024-02-10",
    last_verified_date: "2026-10-28",
    reviewer: "State MSME Verification Desk",
    uncertainties: "District-level ODOP product eligibility varies by all 75 UP districts.",
    is_published: true
  },
  {
    id: "up-cm-yuva-udyami",
    name: "UP Mukhyamantri Yuva Udyami Vikas Abhiyan (CM YUVA)",
    name_hi: "यूपी मुख्यमंत्री युवा उद्यमी विकास अभियान",
    agency: "Directorate of Industries, Govt. of Uttar Pradesh",
    target_group: "Youth (Age 21–40), SC/ST/OBC & Women Micro-Entrepreneurs in UP",
    geography: "Uttar Pradesh",
    applicableStates: ["Uttar Pradesh"],
    benefit_type: "loan",
    benefits_summary: "Interest-free & collateral-free bank loan up to ₹5 Lakhs (plus 10% margin money grant) for young skilled/educated entrepreneurs launching new micro enterprises in Uttar Pradesh.",
    max_amount: 500000,
    subsidy_percentage: "100% Interest Subsidy for 4 years + 10% Margin Money Grant",
    collateral_required: false,
    rules: [
      {
        field: "state",
        operator: "equals",
        value: "Uttar Pradesh",
        ruleDescription: "Applicant must be a resident of Uttar Pradesh setting up unit in UP",
        guidelineQuote: "CM YUVA Abhiyan Sec 2.1: Applicant must be a permanent resident of Uttar Pradesh."
      },
      {
        field: "age",
        operator: "between",
        value: [21, 40],
        ruleDescription: "Applicant age must be between 21 and 40 years",
        guidelineQuote: "CM YUVA Abhiyan Sec 2.2: Age limit 21 to 40 years on application date."
      },
      {
        field: "business_stage",
        operator: "in",
        value: ["idea", "new"],
        ruleDescription: "Designed for new first-time micro enterprises in manufacturing or services",
        guidelineQuote: "CM YUVA Guidelines Sec 3: Supports establishment of new micro industrial or service units."
      }
    ],
    required_documents: [
      { id: "education_cert", name: "8th Pass + Skill / ITI Certificate", detail: "UPSDM / Vishwakarma Shram Samman / ITI / Diploma / Degree", where_to_get: "UP Skill Development Mission or School Board" },
      { id: "domicile_cert", name: "UP Niwas Praman Patra", detail: "Residence proof of Uttar Pradesh", where_to_get: "UP E-District Portal" },
      { id: "project_report", name: "Project Cost Estimate (up to ₹5L)", detail: "Equipment / working capital breakdown", where_to_get: "DIC Facilitation Desk" }
    ],
    application_steps: [
      "Register on diupmsme.upsdc.gov.in under CM YUVA portal.",
      "Upload skill/education proof and project estimate up to ₹5 Lakhs.",
      "100% CGTMSE collateral guarantee fee is borne by the UP Government."
    ],
    official_url: "https://diupmsme.upsdc.gov.in",
    source_guideline: "UP CM YUVA Abhiyan Government Order 2024",
    source_date: "2024-07-01",
    last_verified_date: "2026-10-28",
    reviewer: "State MSME Verification Desk",
    uncertainties: "Requires recognized skill training certificate or minimum 8th pass + trade experience.",
    is_published: true
  },
  {
    id: "punjab-ibdp-micro-subsidy",
    name: "Punjab Industrial & Business Development Policy (IBDP) — MSME & SC/Women Incentive",
    name_hi: "पंजाब औद्योगिक एवं व्यवसाय विकास नीति (IBDP) सब्सिडी",
    agency: "Department of Industries & Commerce, Govt. of Punjab (Invest Punjab)",
    target_group: "New Micro/Small Enterprises, SC, and Women Founders in Punjab",
    geography: "Punjab",
    applicableStates: ["Punjab"],
    benefit_type: "subsidy",
    benefits_summary: "5% annual interest subvention for up to 5 years + 100% Stamp Duty & Electricity Duty exemption + capital/margin support for MSMEs and SC/Women-led units across Punjab.",
    max_amount: 5000000,
    subsidy_percentage: "5% p.a. Interest Subsidy + 100% Stamp Duty & Power Duty Exemption",
    collateral_required: false,
    rules: [
      {
        field: "state",
        operator: "equals",
        value: "Punjab",
        ruleDescription: "Enterprise must be registered and operating within the State of Punjab",
        guidelineQuote: "Punjab IBDP Rules Clause 4.1: Fiscal incentives apply to industrial and service units located in Punjab."
      },
      {
        field: "age",
        operator: "gte",
        value: 18,
        ruleDescription: "Promoter must be at least 18 years of age",
        guidelineQuote: "Standard eligibility criterion for Business First Punjab registration."
      },
      {
        field: "udyam_registered",
        operator: "equals",
        value: true,
        ruleDescription: "Valid Udyam Registration Number is required on Business First Portal",
        guidelineQuote: "Punjab IBDP Operational Guidelines: MSME must hold valid Udyam Registration Certificate."
      }
    ],
    required_documents: [
      { id: "udyam_reg", name: "Udyam Registration Certificate", detail: "Showing Punjab unit address", where_to_get: "udyamregistration.gov.in" },
      { id: "project_report", name: "Fixed Capital Investment (FCI) CA Certificate", detail: "Machinery & plant investment proof", where_to_get: "Chartered Accountant / DIC Punjab" },
      { id: "id_proof", name: "Promoter PAN & Identity Proof", detail: "For Invest Punjab Business First registration", where_to_get: "Authorized Govt Portal" }
    ],
    application_steps: [
      "Create Business User account on Invest Punjab Business First Portal (pbindustries.gov.in).",
      "Submit Common Application Form (CAF) before or upon commencement of commercial production.",
      "District DIC & Invest Punjab team verifies fixed capital investment and sanctions duty exemptions / interest subvention."
    ],
    official_url: "https://pbindustries.gov.in",
    source_guideline: "Punjab Industrial & Business Development Policy 2022–2027",
    source_date: "2023-01-15",
    last_verified_date: "2026-10-29",
    reviewer: "Punjab Industrial Facilitation Desk",
    uncertainties: "Incentive quantum depends on block classification (Border/Kandi/Other Districts) in Punjab.",
    is_published: true
  },
  {
    id: "punjab-pscfc-self-employment",
    name: "PSCFC Concessional Self-Employment Loan & Subsidy — Punjab",
    name_hi: "पंजाब अनुसूचित जाति वित्त निगम (PSCFC) स्वरोजगार ऋण योजना",
    agency: "Punjab Scheduled Castes Land Development & Finance Corporation (PSCFC)",
    target_group: "Scheduled Caste (SC) & Divyangjan Entrepreneurs in Punjab",
    geography: "Punjab",
    applicableStates: ["Punjab"],
    benefit_type: "loan",
    benefits_summary: "Low-interest term loans up to ₹15 Lakhs at 4%–6% p.a. (plus ₹10,000–₹50,000 direct capital subsidy for eligible SC families) for dairy, transport, boutique, repair & retail units in Punjab.",
    max_amount: 1500000,
    subsidy_percentage: "4%–6% p.a. concessional interest + up to ₹50,000 direct subsidy (BPL SC)",
    collateral_required: false,
    rules: [
      {
        field: "state",
        operator: "equals",
        value: "Punjab",
        ruleDescription: "Applicant must be a permanent resident (domicile) of Punjab",
        guidelineQuote: "PSCFC Loan Guidelines Sec 1: Applicable exclusively to permanent residents of Punjab."
      },
      {
        field: "social_category",
        operator: "equals",
        value: "SC",
        ruleDescription: "Applicant must belong to Scheduled Caste (SC) community of Punjab",
        guidelineQuote: "PSCFC Guidelines Sec 2: Only Scheduled Caste persons residing in Punjab are eligible."
      },
      {
        field: "age",
        operator: "between",
        value: [18, 55],
        ruleDescription: "Applicant must be between 18 and 55 years of age",
        guidelineQuote: "PSCFC Sec 3: Minimum 18 years, maximum 55 years."
      }
    ],
    required_documents: [
      { id: "caste_cert", name: "Punjab SC Caste Certificate", detail: "Issued by Tehsildar / SDM in Punjab", where_to_get: "Sewa Kendra Punjab" },
      { id: "domicile_cert", name: "Punjab Residence Certificate", detail: "Issued via e-Sewa Punjab", where_to_get: "Sewa Kendra / connect.punjab.gov.in" },
      { id: "income_cert", name: "Family Annual Income Certificate", detail: "From Tehsildar / Sewa Kendra", where_to_get: "Sewa Kendra Punjab" },
      { id: "project_report", name: "Quotation / Simple Project Plan", detail: "Shop/Dairy/Machinery estimate", where_to_get: "PSCFC District Office" }
    ],
    application_steps: [
      "Visit your district PSCFC office (e.g. Ludhiana, Amritsar, Jalandhar, Patiala) or apply via pscfc.punjab.gov.in.",
      "Submit Punjab SC certificate, Residence certificate, and project quotation.",
      "District Screening Committee verifies application and sanctions concessional loan."
    ],
    official_url: "https://pscfc.punjab.gov.in",
    source_guideline: "PSCFC Direct Lending & NSFDC Tie-Up Guidelines",
    source_date: "2024-03-01",
    last_verified_date: "2026-10-29",
    reviewer: "Punjab SC Finance Desk",
    uncertainties: "Subsidy component depends on family annual income / BPL status verification.",
    is_published: true
  },
  {
    id: "up-vishwakarma-shram-samman",
    name: "UP Vishwakarma Shram Samman Yojana (VSSY)",
    name_hi: "यूपी विश्वकर्मा श्रम सम्मान योजना",
    agency: "Dept. of MSME & Export Promotion, Govt. of Uttar Pradesh",
    target_group: "Traditional Artisans (Tailor, Carpenter, Potter, Blacksmith, Goldsmith, Weaver, Barber) in UP",
    geography: "Uttar Pradesh",
    applicableStates: ["Uttar Pradesh"],
    benefit_type: "training",
    benefits_summary: "Free 6-day residential skill development training with stipend + FREE modern trade toolkit worth ₹15,000 + priority bank credit from ₹10,000 up to ₹10 Lakhs for traditional artisans of Uttar Pradesh.",
    max_amount: 1000000,
    subsidy_percentage: "100% Free Training + Free Modern Toolkit Grant + Collateral-Free Loan Link",
    collateral_required: false,
    rules: [
      {
        field: "state",
        operator: "equals",
        value: "Uttar Pradesh",
        ruleDescription: "Applicant must be a permanent resident (domicile) of Uttar Pradesh",
        guidelineQuote: "UP VSSY Guidelines Clause 2.1: Must be a permanent resident of Uttar Pradesh."
      },
      {
        field: "age",
        operator: "gte",
        value: 18,
        ruleDescription: "Applicant must be at least 18 years old",
        guidelineQuote: "UP VSSY Guidelines Clause 2.2: Minimum age is 18 years."
      },
      {
        field: "is_artisan",
        operator: "equals",
        value: true,
        ruleDescription: "Applicant must belong to notified traditional craftsperson/artisan trades",
        guidelineQuote: "UP VSSY Clause 3: Covers carpenter, tailor, basket weaver, barber, goldsmith, blacksmith, potter, halwai, cobbler."
      }
    ],
    required_documents: [
      { id: "domicile_cert", name: "UP Domicile / Residence Proof", detail: "Ration Card / Voter ID / Niwas Praman Patra", where_to_get: "UP E-District Portal" },
      { id: "id_proof", name: "Identity Proof", detail: "PAN / Voter ID / Driving License", where_to_get: "Authorized Govt Portal" },
      { id: "artisan_self_decl", name: "Traditional Artisan Certificate / Self-Declaration", detail: "Certified by Gram Pradhan / Municipal Councillor / DIC", where_to_get: "Panchayat or DIC UP" }
    ],
    application_steps: [
      "Apply online on diupmsme.upsdc.gov.in under Vishwakarma Shram Samman Yojana.",
      "Attend 6-day training organized at District Industries Centre (DIC) / RSETI.",
      "Receive free modern toolkit & certificate on completion to unlock Mudra / bank loan."
    ],
    official_url: "https://diupmsme.upsdc.gov.in",
    source_guideline: "UP Vishwakarma Shram Samman Yojana Operational Guidelines",
    source_date: "2023-08-15",
    last_verified_date: "2026-10-30",
    reviewer: "UP Artisan Facilitation Desk",
    uncertainties: "District-wise trade batch intake depends on annual UP DIC targets.",
    is_published: true
  },
  {
    id: "up-gramodyog-rojgar",
    name: "UP Mukhyamantri Gramodyog Rojgar Yojana (UPKVIB)",
    name_hi: "यूपी मुख्यमंत्री ग्रामोद्योग रोजगार योजना",
    agency: "Uttar Pradesh Khadi & Village Industries Board (UPKVIB)",
    target_group: "Rural Entrepreneurs, SC/ST, OBC, Women, Minorities & Divyangjan in UP",
    geography: "Uttar Pradesh (Rural)",
    applicableStates: ["Uttar Pradesh"],
    benefit_type: "subsidy",
    benefits_summary: "Term loan up to ₹10 Lakhs for rural manufacturing/service enterprises in UP. General candidates get interest above 4% subsidized; SC/ST/OBC/Women/Divyangjan get 100% interest subsidy for 3 years.",
    max_amount: 1000000,
    subsidy_percentage: "100% Interest Subsidy (0% Interest) for 3 years for SC/ST/OBC/Women/Divyangjan",
    collateral_required: false,
    rules: [
      {
        field: "state",
        operator: "equals",
        value: "Uttar Pradesh",
        ruleDescription: "Unit must be established in rural areas of Uttar Pradesh",
        guidelineQuote: "UPKVIB Operational Manual Sec 1: Applicable in rural blocks across Uttar Pradesh."
      },
      {
        field: "location_type",
        operator: "equals",
        value: "rural",
        ruleDescription: "Project unit must be located in a notified rural area",
        guidelineQuote: "UPKVIB Sec 2: Exclusively for Gramodyog (rural & village industries) in rural areas."
      },
      {
        field: "age",
        operator: "between",
        value: [18, 50],
        ruleDescription: "Applicant age between 18 and 50 years",
        guidelineQuote: "UPKVIB Age Norm: Minimum 18 years, maximum 50 years."
      }
    ],
    required_documents: [
      { id: "domicile_cert", name: "Rural UP Residence Certificate", detail: "Gram Panchayat / Block proof", where_to_get: "UP E-District" },
      { id: "caste_cert", name: "Caste / Category Certificate", detail: "Required for 100% interest waiver benefit", where_to_get: "Tehsil UP" },
      { id: "project_report", name: "Village Industry Project Report", detail: "Machinery & working capital plan up to ₹10L", where_to_get: "District Khadi & Village Industries Office" }
    ],
    application_steps: [
      "Apply online via upkvib.gov.in under Mukhyamantri Gramodyog Rojgar Yojana.",
      "District Village Industries Officer interviews applicant and recommends file to local Rural/PSU bank.",
      "Enjoy 100% interest reimbursement directly into loan account for SC/ST/Women/OBC beneficiaries."
    ],
    official_url: "https://upkvib.gov.in",
    source_guideline: "UP Khadi & Village Industries Board Notification",
    source_date: "2024-01-20",
    last_verified_date: "2026-10-30",
    reviewer: "UP Rural Enterprise Cell",
    uncertainties: "Only 5% own contribution required for special categories vs 10% for general.",
    is_published: true
  },
  {
    id: "punjab-backfinco-empowerment",
    name: "Punjab BACKFINCO Self-Employment Loan (BC, EWS & Minorities)",
    name_hi: "पंजाब बैकफिंको स्वरोजगार ऋण योजना",
    agency: "Punjab Backward Classes Land Development & Finance Corp (BACKFINCO)",
    target_group: "OBC/BC, Economically Backward Classes & Minorities in Punjab",
    geography: "Punjab",
    applicableStates: ["Punjab"],
    benefit_type: "loan",
    benefits_summary: "Concessional term loans from ₹50,000 up to ₹10 Lakhs at 6% p.a. simple interest (5% p.a. for Women New Swarnima & Youth Education/Skill ventures) for self-employment in Punjab.",
    max_amount: 1000000,
    subsidy_percentage: "Concessional 5%–6% p.a. interest (50%+ cheaper than commercial bank rates)",
    collateral_required: false,
    rules: [
      {
        field: "state",
        operator: "equals",
        value: "Punjab",
        ruleDescription: "Applicant must be a permanent resident of Punjab",
        guidelineQuote: "BACKFINCO Punjab Sec 2.1: Applicant must hold Punjab domicile."
      },
      {
        field: "social_category",
        operator: "in",
        value: ["OBC", "Minority", "EWS"],
        ruleDescription: "Applicant must belong to Backward Class (BC/OBC), Minority community, or EWS in Punjab",
        guidelineQuote: "BACKFINCO Eligibility: Backward Classes, Minorities, and Economically Backward persons of Punjab."
      },
      {
        field: "age",
        operator: "between",
        value: [18, 55],
        ruleDescription: "Applicant age between 18 and 55 years",
        guidelineQuote: "BACKFINCO Sec 2.3: Age 18 to 55 years."
      }
    ],
    required_documents: [
      { id: "caste_cert", name: "BC / Minority / EWS Certificate (Punjab)", detail: "Issued by competent Tehsildar/SDM", where_to_get: "Sewa Kendra Punjab" },
      { id: "domicile_cert", name: "Punjab Residence Certificate", detail: "Proof of permanent residence in Punjab", where_to_get: "Sewa Kendra Punjab" },
      { id: "income_cert", name: "Family Annual Income Proof", detail: "Within NBCFDC/NMDFC income ceiling (≤ ₹3 Lakhs)", where_to_get: "Tehsildar / Sewa Kendra" }
    ],
    application_steps: [
      "Download form from backfinco.punjab.gov.in or collect from District BACKFINCO Field Officer.",
      "Submit BC/Minority certificate, income certificate, and equipment/shop quotation.",
      "District Screening Committee approves and disburses directly through BACKFINCO."
    ],
    official_url: "https://backfinco.punjab.gov.in",
    source_guideline: "BACKFINCO Punjab Scheme Manual & NBCFDC Tie-Up",
    source_date: "2024-04-01",
    last_verified_date: "2026-10-30",
    reviewer: "Punjab BC & Minority Desk",
    uncertainties: "Income ceiling of ₹3 Lakhs p.a. applies for NBCFDC/NMDFC concessional refinance lines.",
    is_published: true
  }
];

