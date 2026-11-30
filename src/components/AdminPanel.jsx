import React, { useState, useEffect, useCallback } from 'react';
import { 
  Plus, 
  Trash2, 
  Edit, 
  ShieldCheck, 
  AlertTriangle, 
  FileUp, 
  Check, 
  X, 
  Lock, 
  Eye, 
  EyeOff,
  Clock,
  Database,
  FileSpreadsheet,
  Download,
  RotateCcw,
  Search,
  CheckCircle2,
  Activity
} from 'lucide-react';
import { 
  exportMasterWorkbook, 
  downloadExcelTemplate, 
  parseExcelWorkbook 
} from '../services/excelService';
import { 
  loginAdminApi,
  verifyAdminSessionApi,
  clearAdminToken,
  getAuditLogsApi,
  upsertSchemeApi, 
  deleteSchemeApi, 
  bulkImportSchemesApi, 
  bulkImportPartnersApi 
} from '../services/api';

export function AdminPanel({ schemes, setSchemes, partners, setPartners, onResetDefaults, backendStatus }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [passcode, setPasscode] = useState("");
  const [loginError, setLoginError] = useState("");
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [activeAdminTab, setActiveAdminTab] = useState("schemes"); // "schemes" | "excel" | "verification" | "partners"
  const [adminSearch, setAdminSearch] = useState("");
  const [auditLogs, setAuditLogs] = useState([]);
  const [dbMetrics, setDbMetrics] = useState(null);
  
  // Scheme Modal state
  const [editingScheme, setEditingScheme] = useState(null);
  const [showSchemeModal, setShowSchemeModal] = useState(false);

  // Excel import status banner
  const [importStatus, setImportStatus] = useState(null);
  const [isImporting, setIsImporting] = useState(false);

  const refreshAuditData = useCallback(async () => {
    const res = await getAuditLogsApi();
    if (res?.success) {
      setAuditLogs(res.logs || []);
      setDbMetrics(res.metrics || null);
    }
  }, []);

  // Restore server-signed Admin session if still valid
  useEffect(() => {
    let active = true;
    verifyAdminSessionApi().then((res) => {
      if (active && res?.authenticated) {
        setIsAuthenticated(true);
      }
    });
    return () => { active = false; };
  }, []);

  useEffect(() => {
    if (isAuthenticated) {
      refreshAuditData();
    }
  }, [isAuthenticated, refreshAuditData]);

  // Server-backed Admin Authentication
  const handleLogin = async (e) => {
    e.preventDefault();
    setLoginError("");
    setIsLoggingIn(true);
    const res = await loginAdminApi(passcode);
    setIsLoggingIn(false);
    if (res.success) {
      setIsAuthenticated(true);
      setPasscode("");
    } else {
      setLoginError(res.message || "Invalid passcode. Enter 'sih2026'");
    }
  };

  // Toggle publish
  const togglePublish = async (schemeId) => {
    let updatedItem = null;
    setSchemes(prev => prev.map(s => {
      if (s.id === schemeId) {
        updatedItem = { ...s, is_published: s.is_published === false ? true : false };
        return updatedItem;
      }
      return s;
    }));
    if (updatedItem) {
      await upsertSchemeApi(updatedItem);
      refreshAuditData();
    }
  };

  // Delete scheme
  const deleteScheme = async (schemeId) => {
    if (window.confirm("Are you sure you want to delete this scheme?")) {
      setSchemes(prev => prev.filter(s => s.id !== schemeId));
      await deleteSchemeApi(schemeId);
      refreshAuditData();
    }
  };

  // Stale data calculation (> 90 days)
  const isStale = (dateStr) => {
    if (!dateStr) return true;
    const diffDays = (new Date() - new Date(dateStr)) / (1000 * 60 * 60 * 24);
    return diffDays > 90;
  };

  // Real Excel/CSV Upload Handler
  const handleExcelUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setIsImporting(true);
    setImportStatus(null);

    try {
      const result = await parseExcelWorkbook(file, schemes, partners);
      const totalChanges = result.addedSchemes + result.updatedSchemes + result.addedPartners + result.updatedPartners;

      if (totalChanges === 0) {
        setImportStatus({
          type: "warning",
          title: "No recognizable Schemes or Partners found",
          detail: "Please ensure your Excel file uses the column headers from our downloadable template (e.g. name, agency, benefit_type)."
        });
      } else {
        if (result.addedSchemes + result.updatedSchemes > 0) {
          setSchemes(result.mergedSchemes);
          await bulkImportSchemesApi(result.mergedSchemes);
        }
        if (result.addedPartners + result.updatedPartners > 0) {
          setPartners(result.mergedPartners);
          await bulkImportPartnersApi(result.mergedPartners);
        }
        await refreshAuditData();
        setImportStatus({
          type: "success",
          title: `Successfully synced "${file.name}" to MongoDB`,
          detail: `Schemes: ${result.addedSchemes} added, ${result.updatedSchemes} updated · Partners: ${result.addedPartners} added, ${result.updatedPartners} updated.`
        });
      }
    } catch (err) {
      setImportStatus({
        type: "error",
        title: "Failed to parse Excel file",
        detail: err.message || "Make sure the file is a valid .xlsx, .xls, or .csv document."
      });
    } finally {
      setIsImporting(false);
      e.target.value = "";
    }
  };

  const filteredAdminSchemes = schemes.filter(s => {
    if (!adminSearch) return true;
    const q = adminSearch.toLowerCase();
    return (
      s.name?.toLowerCase().includes(q) ||
      s.agency?.toLowerCase().includes(q) ||
      s.geography?.toLowerCase().includes(q)
    );
  });

  if (!isAuthenticated) {
    return (
      <div className="max-w-md mx-auto my-8 sm:my-12 bg-white p-6 sm:p-8 border border-slate-200 shadow-md text-center space-y-5">
        <div className="w-14 h-14 bg-[#0B1E3D] text-[#EE3E23] flex items-center justify-center mx-auto">
          <Lock className="w-6 h-6" />
        </div>
        <div>
          <span className="text-[11px] font-bold uppercase tracking-widest text-[#EE3E23]">
            Restricted Management Console
          </span>
          <h2 className="text-xl font-bold text-[#11223E] mt-1">Admin &amp; Excel Data Portal</h2>
          <p className="text-xs text-slate-500 mt-1">
            HMAC Bearer-Token authenticated access to MongoDB schemes, rules &amp; audit trail.
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4 text-left pt-1">
          <div>
            <label className="block text-xs font-bold text-[#11223E] mb-1.5">
              Admin Access Passcode
            </label>
            <input
              type="password"
              value={passcode}
              onChange={(e) => setPasscode(e.target.value)}
              placeholder="Enter passcode (e.g. sih2026)"
              className="w-full px-3.5 py-2.5 border border-slate-300 text-sm focus:outline-none focus:border-[#0B1E3D]"
            />
            {loginError && (
              <p className="text-xs text-rose-600 font-semibold mt-1.5">{loginError}</p>
            )}
            <span className="text-[11px] text-slate-400 mt-1.5 block">
              Enter your configured <code className="bg-slate-100 px-1.5 py-0.5 text-[#EE3E23] font-mono font-semibold">ADMIN_PASSCODE</code> (local default: <code className="bg-slate-100 px-1 py-0.5 font-mono">sih2026</code>)
            </span>
          </div>

          <button
            type="submit"
            disabled={isLoggingIn}
            className="w-full py-2.5 bg-[#0B1E3D] hover:bg-[#15315e] text-white font-semibold text-sm transition shadow-sm disabled:opacity-60"
          >
            {isLoggingIn ? "Verifying..." : "Authenticate & Access Portal"}
          </button>
        </form>
      </div>
    );
  }

  const isMongoLive = dbMetrics?.mongoConnected ?? backendStatus?.mongoConnected;

  return (
    <div className="space-y-6">
      {/* Admin Top Header */}
      <div className="bg-[#0B1E3D] p-5 sm:p-6 text-white shadow-md flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold uppercase tracking-widest text-[#EE3E23]">
            <ShieldCheck className="w-4 h-4 shrink-0" />
            <span>Authenticated Session · MERN Admin &amp; Excel Console</span>
            <span className={`ml-1 inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold ${
              isMongoLive 
                ? "bg-emerald-500/20 text-emerald-300 border border-emerald-400/30" 
                : "bg-amber-500/20 text-amber-300 border border-amber-400/30"
            }`}>
              <Database className="w-3 h-3" />
              {isMongoLive ? "MongoDB Active (udyamsathi)" : "Offline Cache Mode"}
            </span>
          </div>
          <h1 className="text-xl sm:text-2xl font-bold mt-1.5">
            Scheme Verification, Rule Builder &amp; Excel Manager
          </h1>
          <p className="text-xs text-slate-300 mt-0.5">
            Directly edit schemes in MongoDB OR export everything to Excel, edit offline, and re-import in 1 click.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 self-start md:self-auto">
          <button
            type="button"
            onClick={() => exportMasterWorkbook(schemes, partners)}
            className="flex items-center gap-1.5 text-xs px-3.5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold transition"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export Excel (.xlsx)</span>
          </button>
          <button
            type="button"
            onClick={() => {
              clearAdminToken();
              setIsAuthenticated(false);
            }}
            className="text-xs px-3.5 py-2 bg-white/10 hover:bg-white/20 text-white font-semibold transition border border-white/15"
          >
            Logout
          </button>
        </div>
      </div>

      {/* Admin Tabs */}
      <div className="flex overflow-x-auto whitespace-nowrap gap-2 border-b border-slate-200 pb-2">
        {[
          { id: "schemes", label: `Schemes Catalog (${schemes.length})`, icon: Database },
          { id: "excel", label: "Excel Import / Export (.xlsx)", icon: FileSpreadsheet },
          { id: "verification", label: "Audit Log & Stale Alerts", icon: Clock },
          { id: "partners", label: `Channel Partners (${partners.length})`, icon: FileUp },
        ].map(tab => {
          const Icon = tab.icon;
          const isActive = activeAdminTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveAdminTab(tab.id)}
              className={`flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-semibold transition shrink-0 focus:outline-none border ${
                isActive
                  ? "bg-[#EE3E23] text-white border-[#EE3E23]"
                  : "bg-white text-[#11223E] border-slate-200 hover:border-slate-300"
              }`}
            >
              <Icon className="w-3.5 h-3.5 shrink-0" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* TAB 1: Curated Schemes Management */}
      {activeAdminTab === "schemes" && (
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-3.5 border border-slate-200">
            <div className="relative w-full sm:w-80">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="text"
                value={adminSearch}
                onChange={(e) => setAdminSearch(e.target.value)}
                placeholder="Search schemes by name, state or agency..."
                className="w-full pl-9 pr-3 py-2 border border-slate-200 text-xs bg-[#F7F8FA] focus:outline-none focus:border-[#0B1E3D]"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setActiveAdminTab("excel")}
                className="flex items-center justify-center gap-1.5 px-3.5 py-2 border border-slate-300 bg-white hover:bg-slate-50 text-[#11223E] text-xs font-semibold transition"
              >
                <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-600" />
                <span>Bulk Excel Import</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setEditingScheme({
                    id: `scheme-${Date.now()}`,
                    name: "",
                    name_hi: "",
                    agency: "",
                    target_group: "",
                    geography: "National",
                    applicableStates: undefined,
                    benefit_type: "loan",
                    benefits_summary: "",
                    max_amount: 1000000,
                    subsidy_percentage: "",
                    collateral_required: false,
                    rules: [],
                    required_documents: [
                      { id: "id_proof", name: "Identity Proof (PAN / Voter ID)", detail: "Valid government ID", where_to_get: "Authorized Portal" },
                      { id: "udyam_reg", name: "Udyam Registration Certificate", detail: "Free MSME Registration", where_to_get: "udyamregistration.gov.in" }
                    ],
                    application_steps: [],
                    official_url: "https://www.myscheme.gov.in",
                    source_guideline: "",
                    source_date: new Date().toISOString().split("T")[0],
                    last_verified_date: new Date().toISOString().split("T")[0],
                    reviewer: "Admin Reviewer",
                    is_published: true
                  });
                  setShowSchemeModal(true);
                }}
                className="flex items-center justify-center gap-1.5 px-4 py-2 bg-[#EE3E23] hover:bg-[#d63219] text-white text-xs font-semibold transition"
              >
                <Plus className="w-4 h-4" />
                <span>Add New Scheme</span>
              </button>
            </div>
          </div>

          <div className="bg-white border border-slate-200 overflow-hidden shadow-xs">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[680px] text-left text-xs">
                <thead className="bg-[#F7F8FA] border-b border-slate-200 text-[#11223E] font-bold uppercase text-[11px]">
                  <tr>
                    <th className="p-3.5">Status</th>
                    <th className="p-3.5">Scheme Name</th>
                    <th className="p-3.5">Scope / State</th>
                    <th className="p-3.5">Agency</th>
                    <th className="p-3.5">Rules</th>
                    <th className="p-3.5">Verified</th>
                    <th className="p-3.5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {filteredAdminSchemes.map(s => {
                    const stale = isStale(s.last_verified_date);
                    const stateScope = Array.isArray(s.applicableStates) && s.applicableStates.length > 0
                      ? s.applicableStates.join(', ')
                      : 'All India (Central)';
                    return (
                      <tr key={s.id} className="hover:bg-slate-50 transition">
                        <td className="p-3.5">
                          <button
                            onClick={() => togglePublish(s.id)}
                            className={`flex items-center gap-1 px-2.5 py-0.5 text-[10px] font-bold border ${
                              s.is_published !== false
                                ? "bg-emerald-50 text-emerald-800 border-emerald-300"
                                : "bg-slate-100 text-slate-600 border-slate-300"
                            }`}
                            title="Toggle Live / Draft"
                          >
                            {s.is_published !== false ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
                            <span>{s.is_published !== false ? "Live" : "Draft"}</span>
                          </button>
                        </td>
                        <td className="p-3.5 font-bold text-[#11223E] max-w-xs">
                          <div>{s.name}</div>
                          <span className="text-[11px] text-slate-400 font-normal line-clamp-1">{s.target_group}</span>
                        </td>
                        <td className="p-3.5">
                          <span className={`px-2 py-0.5 text-[10px] font-bold ${
                            stateScope.includes('Central')
                              ? 'bg-slate-100 text-[#11223E]'
                              : 'bg-[#EE3E23]/10 text-[#EE3E23]'
                          }`}>
                            {stateScope}
                          </span>
                        </td>
                        <td className="p-3.5 text-slate-600 max-w-[200px] truncate">{s.agency}</td>
                        <td className="p-3.5 font-semibold text-slate-700">{s.rules?.length || 0} cond.</td>
                        <td className="p-3.5">
                          <span className={`inline-block px-2 py-0.5 text-[11px] font-mono ${
                            stale ? "bg-rose-100 text-rose-800 font-bold" : "text-slate-600"
                          }`}>
                            {s.last_verified_date}
                          </span>
                        </td>
                        <td className="p-3.5 text-right">
                          <div className="flex items-center justify-end gap-1.5">
                            <button
                              onClick={() => {
                                setEditingScheme(s);
                                setShowSchemeModal(true);
                              }}
                              className="p-1.5 text-slate-500 hover:text-[#EE3E23] hover:bg-orange-50 border border-transparent hover:border-orange-200 transition"
                              title="Edit Scheme & Rules"
                            >
                              <Edit className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={() => deleteScheme(s.id)}
                              className="p-1.5 text-slate-500 hover:text-rose-600 hover:bg-rose-50 border border-transparent hover:border-rose-200 transition"
                              title="Delete Scheme"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: EXCEL BULK IMPORT / EXPORT WORKSPACE */}
      {activeAdminTab === "excel" && (
        <div className="space-y-6">
          {/* Status Feedback Banner */}
          {importStatus && (
            <div className={`p-4 border flex items-start gap-3 text-xs ${
              importStatus.type === 'success'
                ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
                : importStatus.type === 'warning'
                  ? 'bg-amber-50 border-amber-300 text-amber-950'
                  : 'bg-rose-50 border-rose-300 text-rose-950'
            }`}>
              <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
              <div>
                <div className="font-bold text-sm">{importStatus.title}</div>
                <div className="mt-0.5">{importStatus.detail}</div>
              </div>
            </div>
          )}

          {/* 3-Step Excel Management Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {/* Step 1: Export Live Master Excel */}
            <div className="bg-white border border-slate-200 p-6 space-y-4 flex flex-col justify-between shadow-xs">
              <div className="space-y-2">
                <span className="text-[10px] font-bold uppercase tracking-widest text-emerald-700 bg-emerald-50 px-2 py-0.5 border border-emerald-200">
                  Step 1 · Export
                </span>
                <h3 className="text-base font-bold text-[#11223E]">
                  Download Current Master Excel
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Exports all <strong>{schemes.length} Schemes</strong> and <strong>{partners.length} Partners</strong> into a clean 2-sheet <code className="bg-slate-100 px-1">.xlsx</code> file. Edit values, amounts, or add new rows directly in Excel.
                </p>
              </div>
              <button
                type="button"
                onClick={() => exportMasterWorkbook(schemes, partners)}
                className="w-full py-2.5 bg-[#0B1E3D] hover:bg-[#15315e] text-white text-xs font-semibold flex items-center justify-center gap-2 transition"
              >
                <Download className="w-4 h-4 text-[#EE3E23]" />
                <span>Download Master Data (.xlsx)</span>
              </button>
            </div>

            {/* Step 2: Blank / Sample Starter Template */}
            <div className="bg-white border border-slate-200 p-6 space-y-4 flex flex-col justify-between shadow-xs">
              <div className="space-y-2">
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#B46E41] bg-[#F7F5F0] px-2 py-0.5 border border-amber-900/15">
                  Step 2 · Template
                </span>
                <h3 className="text-base font-bold text-[#11223E]">
                  Get Blank Upload Template
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Starting fresh? Download our formatted template with 1 sample Uttar Pradesh row, 1 sample Punjab row, and 1 Partner row showing exact column headers.
                </p>
              </div>
              <button
                type="button"
                onClick={downloadExcelTemplate}
                className="w-full py-2.5 border border-[#11223E] text-[#11223E] hover:bg-[#11223E] hover:text-white text-xs font-semibold flex items-center justify-center gap-2 transition"
              >
                <FileSpreadsheet className="w-4 h-4" />
                <span>Download Template (.xlsx)</span>
              </button>
            </div>

            {/* Step 3: Upload / Import Excel */}
            <div className="bg-[#F7F5F0] border border-amber-900/20 p-6 space-y-4 flex flex-col justify-between shadow-xs">
              <div className="space-y-2">
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#EE3E23] bg-[#EE3E23]/10 px-2 py-0.5">
                  Step 3 · Import &amp; Sync
                </span>
                <h3 className="text-base font-bold text-[#11223E]">
                  Upload Edited Excel File
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Upload <code className="bg-white px-1">.xlsx</code>, <code className="bg-white px-1">.xls</code>, or <code className="bg-white px-1">.csv</code>. Matching IDs automatically <strong>update</strong>; new rows are <strong>added</strong> live &amp; synced with the Express backend.
                </p>
              </div>
              <label className="w-full py-2.5 bg-[#EE3E23] hover:bg-[#d63219] text-white text-xs font-semibold flex items-center justify-center gap-2 transition cursor-pointer">
                <FileUp className="w-4 h-4" />
                <span>{isImporting ? "Importing..." : "Select & Upload Excel (.xlsx)"}</span>
                <input 
                  type="file" 
                  accept=".xlsx,.xls,.csv" 
                  onChange={handleExcelUpload} 
                  className="hidden" 
                  disabled={isImporting}
                />
              </label>
            </div>
          </div>

          {/* Excel Column Reference & Safe Reset */}
          <div className="bg-white border border-slate-200 p-5 sm:p-6 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-3">
              <div>
                <h4 className="font-bold text-sm text-[#11223E]">Supported Excel Columns Guide</h4>
                <p className="text-xs text-slate-500">Manage eligibility rules directly from Excel without touching code:</p>
              </div>
              {onResetDefaults && (
                <button
                  type="button"
                  onClick={() => {
                    if (window.confirm("Restore original built-in Central, UP & Punjab verified schemes and partners?")) {
                      onResetDefaults();
                      setImportStatus({
                        type: "success",
                        title: "Reset to Built-In Verified Dataset",
                        detail: "All built-in Central, Uttar Pradesh, and Punjab schemes & partners have been restored."
                      });
                    }
                  }}
                  className="flex items-center gap-1.5 px-3 py-1.5 border border-rose-200 text-rose-700 hover:bg-rose-50 text-xs font-semibold transition self-start"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset to Built-In Defaults</span>
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-600">
              <div className="space-y-1.5">
                <div className="font-bold text-[#11223E]">Schemes Sheet Key Columns:</div>
                <ul className="list-disc pl-4 space-y-1 text-[11px]">
                  <li><code>id</code>: Unique slug (leave blank for auto-ID on new schemes)</li>
                  <li><code>applicable_states</code>: Write <strong>All</strong> for Central/Common, or <strong>Uttar Pradesh</strong> / <strong>Punjab</strong></li>
                  <li><code>benefit_type</code>: <code>loan</code> | <code>subsidy</code> | <code>training</code> | <code>guarantee</code></li>
                  <li><code>rule_min_age</code> / <code>rule_max_age</code>: Numeric age rule (e.g. <code>18</code>, <code>50</code>)</li>
                  <li><code>rule_categories</code>: Comma-separated (e.g. <code>SC, ST, OBC</code>)</li>
                  <li><code>required_docs_summary</code>: Pipe-separated list (e.g. <code>PAN | Domicile | DPR</code>)</li>
                </ul>
              </div>

              <div className="space-y-1.5">
                <div className="font-bold text-[#11223E]">Partners Sheet Key Columns:</div>
                <ul className="list-disc pl-4 space-y-1 text-[11px]">
                  <li><code>name</code>, <code>type</code> (DIC / Public Sector Bank / MSME-DFO / CSC Seva Kendra)</li>
                  <li><code>state</code> (e.g. Uttar Pradesh, Punjab), <code>district</code>, <code>pincode</code></li>
                  <li><code>address</code>, <code>phone</code>, <code>email</code>, <code>website</code></li>
                  <li><code>schemes_handled</code>: Comma-separated scheme IDs</li>
                  <li><code>lat</code>, <code>lng</code>: Coordinates for Leaflet map pin</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: Verification Log & Stale Alerts */}
      {activeAdminTab === "verification" && (
        <div className="space-y-5">
          {/* Live MongoDB Persistence & Telemetry Strip */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white border border-slate-200 p-4 space-y-1">
              <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Primary Storage Engine
              </div>
              <div className="text-sm font-bold text-[#11223E] flex items-center gap-2">
                <Database className={`w-4 h-4 ${isMongoLive ? "text-emerald-600" : "text-amber-600"}`} />
                <span>{isMongoLive ? "MongoDB Active (udyamsathi)" : "Offline Browser Fallback"}</span>
              </div>
              <div className="text-[11px] text-slate-500">
                {dbMetrics?.schemesInDb ?? schemes.length} schemes · {dbMetrics?.partnersInDb ?? partners.length} partners persisted
              </div>
            </div>

            <div className="bg-white border border-slate-200 p-4 space-y-1">
              <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Zero-PII Evaluations Logged
              </div>
              <div className="text-sm font-bold text-[#11223E] flex items-center gap-2">
                <Activity className="w-4 h-4 text-[#EE3E23]" />
                <span>{dbMetrics?.evaluationsLogged ?? 0} Anonymous Runs</span>
              </div>
              <div className="text-[11px] text-slate-500">
                {dbMetrics?.topStates?.length
                  ? `Top Region: ${dbMetrics.topStates[0].state} (${dbMetrics.topStates[0].count})`
                  : "DPDP Compliant: Aadhaar & PII never stored"}
              </div>
            </div>

            <div className="bg-[#F7F5F0] border border-amber-900/15 p-4 text-xs text-[#11223E] flex items-start gap-2.5">
              <Clock className="w-4 h-4 text-[#B46E41] shrink-0 mt-0.5" />
              <div className="leading-relaxed text-[11px]">
                <strong className="font-bold">90-Day Audit Policy:</strong> Schemes unverified beyond 90 days raise automated alerts below.
              </div>
            </div>
          </div>

          {/* Persisted Server Mutation Audit Trail */}
          {auditLogs.length > 0 && (
            <div className="bg-white border border-slate-200 overflow-hidden shadow-xs">
              <div className="p-3.5 bg-[#0B1E3D] text-white font-bold text-xs flex items-center justify-between">
                <span>Live Database Audit Trail ({auditLogs.length} Recent Events)</span>
                <button
                  type="button"
                  onClick={refreshAuditData}
                  className="text-[11px] text-slate-300 hover:text-white underline"
                >
                  Refresh
                </button>
              </div>
              <div className="divide-y divide-slate-100 max-h-60 overflow-y-auto">
                {auditLogs.map((log, i) => (
                  <div key={log.id || i} className="px-4 py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-xs">
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 text-[10px] font-mono font-bold bg-slate-100 text-[#0B1E3D]">
                        {log.action}
                      </span>
                      <span className="text-[#11223E] font-medium">{log.summary}</span>
                    </div>
                    <div className="text-[11px] text-slate-400 font-mono">
                      {log.actor} · {new Date(log.createdAt).toLocaleString()}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="bg-white border border-slate-200 overflow-hidden shadow-xs">
            <div className="p-4 bg-[#F7F8FA] border-b border-slate-200 font-bold text-[#11223E] text-xs flex justify-between">
              <span>Audit Log &amp; Verification Status</span>
              <span>Total Catalog: {schemes.length} Schemes</span>
            </div>
            <div className="divide-y divide-slate-100">
              {schemes.map(s => {
                const stale = isStale(s.last_verified_date);
                return (
                  <div key={s.id} className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                    <div className="space-y-1">
                      <div className="font-bold text-sm text-[#11223E]">{s.name}</div>
                      <div className="text-slate-500 text-[11px]">
                        <strong>Source:</strong> {s.source_guideline} ({s.source_date || "Verified"})
                      </div>
                      <div className="text-slate-500 text-[11px]">
                        <strong>Audit Reviewer:</strong> {s.reviewer}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      <div className="text-left sm:text-right">
                        <div className="text-slate-400 text-[10px]">Last Audited</div>
                        <div className="font-mono font-bold text-[#11223E] text-xs">{s.last_verified_date}</div>
                      </div>

                      {stale ? (
                        <span className="px-2.5 py-0.5 text-[11px] font-bold bg-rose-100 text-rose-800 border border-rose-300 flex items-center gap-1">
                          <AlertTriangle className="w-3 h-3 text-rose-600" />
                          <span>Stale (&gt;90d)</span>
                        </span>
                      ) : (
                        <span className="px-2.5 py-0.5 text-[11px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-300 flex items-center gap-1">
                          <Check className="w-3 h-3 text-emerald-600" />
                          <span>Verified</span>
                        </span>
                      )}

                      <button
                        onClick={async () => {
                          const today = new Date().toISOString().split("T")[0];
                          let updatedScheme = null;
                          setSchemes(prev => prev.map(item => {
                            if (item.id === s.id) {
                              updatedScheme = { ...item, last_verified_date: today };
                              return updatedScheme;
                            }
                            return item;
                          }));
                          if (updatedScheme) await upsertSchemeApi(updatedScheme);
                        }}
                        className="px-3 py-1 border border-slate-300 hover:border-[#0B1E3D] text-[#11223E] font-semibold text-[11px]"
                      >
                        Re-verify
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: Channel Partner Upload */}
      {activeAdminTab === "partners" && (
        <div className="space-y-4">
          <div className="bg-white border border-slate-200 p-6 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h3 className="font-bold text-base text-[#11223E]">Partner Directory &amp; Bulk Upload</h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Upload official DIC, MSME-DFO, or Lead Bank lists via Excel (.xlsx) or CSV.
                </p>
              </div>
              <button
                type="button"
                onClick={() => exportMasterWorkbook(schemes, partners)}
                className="px-4 py-2 border border-slate-300 text-xs font-semibold text-[#11223E] hover:bg-slate-50"
              >
                Export Partners (.xlsx)
              </button>
            </div>

            <label className="block border-2 border-dashed border-slate-300 p-6 text-center hover:border-[#EE3E23] transition cursor-pointer bg-[#F7F8FA]">
              <FileUp className="w-8 h-8 text-[#EE3E23] mx-auto mb-2" />
              <span className="text-xs font-bold text-[#EE3E23] hover:underline">
                Click to upload Partner Excel (.xlsx) or CSV file
              </span>
              <input type="file" accept=".xlsx,.xls,.csv" onChange={handleExcelUpload} className="hidden" />
              <p className="text-[11px] text-slate-400 mt-1">Appends &amp; updates Uttar Pradesh, Punjab, and PAN-India branches</p>
            </label>
          </div>
        </div>
      )}

      {/* Edit / Add Scheme Modal */}
      {showSchemeModal && editingScheme && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-2 sm:p-4">
          <div className="bg-white max-w-3xl w-full p-5 sm:p-6 shadow-2xl space-y-4 max-h-[92vh] overflow-y-auto border border-slate-200">
            <div className="flex items-center justify-between border-b pb-3">
              <h3 className="font-bold text-base sm:text-lg text-[#11223E] truncate pr-2">
                {editingScheme.id.startsWith("scheme-") ? "Add New Verified Scheme" : `Edit: ${editingScheme.name}`}
              </h3>
              <button onClick={() => setShowSchemeModal(false)} className="text-slate-400 hover:text-[#11223E] shrink-0">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-xs">
              <div>
                <label className="block font-bold text-[#11223E] mb-1">Scheme Official Name *</label>
                <input
                  type="text"
                  value={editingScheme.name}
                  onChange={(e) => setEditingScheme({ ...editingScheme, name: e.target.value })}
                  placeholder="e.g. UP ODOP Margin Money"
                  className="w-full px-3 py-2 border border-slate-300 focus:outline-none focus:border-[#0B1E3D]"
                />
              </div>

              <div>
                <label className="block font-bold text-[#11223E] mb-1">Name in Hindi (हिंदी)</label>
                <input
                  type="text"
                  value={editingScheme.name_hi || ""}
                  onChange={(e) => setEditingScheme({ ...editingScheme, name_hi: e.target.value })}
                  placeholder="e.g. स्टैंड-अप इंडिया"
                  className="w-full px-3 py-2 border border-slate-300 focus:outline-none focus:border-[#0B1E3D]"
                />
              </div>

              <div>
                <label className="block font-bold text-[#11223E] mb-1">Managing Agency *</label>
                <input
                  type="text"
                  value={editingScheme.agency}
                  onChange={(e) => setEditingScheme({ ...editingScheme, agency: e.target.value })}
                  placeholder="e.g. Dept. of MSME"
                  className="w-full px-3 py-2 border border-slate-300 focus:outline-none focus:border-[#0B1E3D]"
                />
              </div>

              <div>
                <label className="block font-bold text-[#11223E] mb-1">Scope / Applicable State</label>
                <select
                  value={
                    Array.isArray(editingScheme.applicableStates) && editingScheme.applicableStates.length > 0
                      ? editingScheme.applicableStates[0]
                      : "All"
                  }
                  onChange={(e) => {
                    const val = e.target.value;
                    setEditingScheme({
                      ...editingScheme,
                      geography: val === "All" ? "National" : val,
                      applicableStates: val === "All" ? undefined : [val]
                    });
                  }}
                  className="w-full px-3 py-2 border border-slate-300 bg-white focus:outline-none focus:border-[#0B1E3D]"
                >
                  <option value="All">All India (Central / Common)</option>
                  <option value="Uttar Pradesh">Uttar Pradesh Only</option>
                  <option value="Punjab">Punjab Only</option>
                </select>
              </div>

              <div>
                <label className="block font-bold text-[#11223E] mb-1">Benefit Type</label>
                <select
                  value={editingScheme.benefit_type}
                  onChange={(e) => setEditingScheme({ ...editingScheme, benefit_type: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 bg-white focus:outline-none focus:border-[#0B1E3D]"
                >
                  <option value="loan">Loan / Credit</option>
                  <option value="subsidy">Subsidy / Grant</option>
                  <option value="training">Skill &amp; Toolkit</option>
                  <option value="guarantee">Credit Guarantee</option>
                </select>
              </div>

              <div>
                <label className="block font-bold text-[#11223E] mb-1">Max Funding Ceiling (₹ INR)</label>
                <input
                  type="number"
                  value={editingScheme.max_amount || 0}
                  onChange={(e) => setEditingScheme({ ...editingScheme, max_amount: Number(e.target.value) })}
                  className="w-full px-3 py-2 border border-slate-300 focus:outline-none focus:border-[#0B1E3D]"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block font-bold text-[#11223E] mb-1">Target Group</label>
                <input
                  type="text"
                  value={editingScheme.target_group || ""}
                  onChange={(e) => setEditingScheme({ ...editingScheme, target_group: e.target.value })}
                  placeholder="e.g. SC, ST, Women & Artisans"
                  className="w-full px-3 py-2 border border-slate-300 focus:outline-none focus:border-[#0B1E3D]"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block font-bold text-[#11223E] mb-1">Benefits Summary *</label>
                <textarea
                  rows="2"
                  value={editingScheme.benefits_summary}
                  onChange={(e) => setEditingScheme({ ...editingScheme, benefits_summary: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 focus:outline-none focus:border-[#0B1E3D]"
                />
              </div>

              <div>
                <label className="block font-bold text-[#11223E] mb-1">Official Portal URL *</label>
                <input
                  type="url"
                  value={editingScheme.official_url}
                  onChange={(e) => setEditingScheme({ ...editingScheme, official_url: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 focus:outline-none focus:border-[#0B1E3D]"
                />
              </div>

              <div>
                <label className="block font-bold text-[#11223E] mb-1">Reviewer Name *</label>
                <input
                  type="text"
                  value={editingScheme.reviewer}
                  onChange={(e) => setEditingScheme({ ...editingScheme, reviewer: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 focus:outline-none focus:border-[#0B1E3D]"
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 border-t pt-3">
              <button
                type="button"
                onClick={() => setShowSchemeModal(false)}
                className="px-4 py-2 border border-slate-300 text-xs font-semibold text-slate-600 hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={async () => {
                  if (!editingScheme.name || !editingScheme.agency) {
                    alert("Scheme Name and Managing Agency cannot be empty!");
                    return;
                  }
                  const schemeToSave = { ...editingScheme };
                  // Ensure state rule stays synced if single state selected & no state rule present yet
                  if (Array.isArray(schemeToSave.applicableStates) && schemeToSave.applicableStates.length === 1) {
                    const hasStateRule = schemeToSave.rules?.some(r => r.field === 'state');
                    if (!hasStateRule) {
                      schemeToSave.rules = [
                        {
                          field: 'state',
                          operator: 'equals',
                          value: schemeToSave.applicableStates[0],
                          ruleDescription: `Must be located in ${schemeToSave.applicableStates[0]}`,
                          guidelineQuote: `State Scheme Rule: Restricted to ${schemeToSave.applicableStates[0]}.`
                        },
                        ...(schemeToSave.rules || [])
                      ];
                    }
                  }

                  setSchemes(prev => {
                    const idx = prev.findIndex(s => s.id === schemeToSave.id);
                    if (idx >= 0) {
                      const copy = [...prev];
                      copy[idx] = schemeToSave;
                      return copy;
                    }
                    return [schemeToSave, ...prev];
                  });
                  await upsertSchemeApi(schemeToSave);
                  await refreshAuditData();
                  setShowSchemeModal(false);
                }}
                className="px-6 py-2 bg-[#EE3E23] hover:bg-[#d63219] text-white text-xs font-semibold shadow-sm"
              >
                Save Scheme
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
