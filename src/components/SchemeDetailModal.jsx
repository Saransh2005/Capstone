import React from 'react';
import { 
  X, 
  CheckCircle2, 
  XCircle, 
  HelpCircle, 
  ExternalLink, 
  ShieldCheck, 
  FileText, 
  Building, 
  Calendar, 
  UserCheck, 
  Compass, 
  CheckSquare 
} from 'lucide-react';

export function SchemeDetailModal({ evaluation, onClose, onOpenChecklist }) {
  if (!evaluation) return null;

  const { scheme, status, matchedConditions, unmatchedConditions, unknownConditions } = evaluation;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-2 sm:p-4 md:p-6 animate-fadeIn">
      <div className="bg-white rounded-2xl sm:rounded-3xl max-w-3xl w-full shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[94vh]">
        {/* Modal Header */}
        <div className="p-4 sm:p-6 bg-slate-900 text-white flex items-start justify-between gap-3 border-b border-slate-800">
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <span className="px-2 py-0.5 rounded-full text-[10px] sm:text-[11px] font-bold uppercase tracking-wider bg-orange-600/90 text-white">
                {scheme.benefit_type}
              </span>
              <span className="text-[11px] text-slate-400">SIH26092 Verified Scheme</span>
            </div>
            <h2 className="text-lg sm:text-2xl font-black text-white leading-tight">{scheme.name}</h2>
            {scheme.name_hi && <p className="text-xs sm:text-sm text-slate-300 font-medium mt-0.5">{scheme.name_hi}</p>}
            <p className="text-[11px] sm:text-xs text-slate-400 mt-1">{scheme.agency}</p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 sm:p-2 rounded-full hover:bg-slate-800 text-slate-400 hover:text-white transition shrink-0"
          >
            <X className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>
        </div>

        {/* Modal Scrollable Content */}
        <div className="p-4 sm:p-6 space-y-5 overflow-y-auto text-slate-800 flex-1">
          {/* Section 1: Overview & Financial Benefits */}
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-3.5 sm:p-5">
            <h3 className="text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
              Financial Benefits & Coverage Limits
            </h3>
            <p className="text-xs sm:text-sm text-slate-800 leading-relaxed font-medium">
              {scheme.benefits_summary}
            </p>
            {scheme.subsidy_percentage && (
              <div className="mt-2.5 inline-block bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs px-2.5 py-1 rounded-lg font-semibold">
                Subsidy / Grant Benefit: {scheme.subsidy_percentage}
              </div>
            )}
          </div>

          {/* Section 2: Condition-by-Condition Rule Breakdown */}
          <div>
            <div className="flex items-center justify-between mb-2.5">
              <h3 className="text-sm sm:text-base font-bold text-slate-900">
                Transparent Eligibility Breakdown
              </h3>
              <span className="text-[11px] font-medium text-slate-500">
                Rule Engine Output
              </span>
            </div>

            <div className="space-y-2.5">
              {/* Matched Conditions */}
              {matchedConditions.map((cond, idx) => (
                <div key={idx} className="p-3 sm:p-3.5 rounded-xl border border-emerald-200 bg-emerald-50/60">
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <div className="space-y-1">
                      <div className="text-xs sm:text-sm font-semibold text-emerald-950">
                        {cond.ruleDescription}
                      </div>
                      <div className="text-[11px] sm:text-xs text-emerald-800">
                        <span className="font-semibold">Your Profile:</span> {String(cond.userValue)}
                      </div>
                      <div className="text-[10px] sm:text-[11px] text-emerald-700/90 italic bg-white/70 p-2 rounded-lg border border-emerald-200/50 mt-1">
                        "{cond.guidelineQuote}"
                      </div>
                    </div>
                  </div>
                </div>
              ))}

              {/* Unmatched Conditions */}
              {unmatchedConditions.map((cond, idx) => (
                <div key={idx} className="p-3 sm:p-3.5 rounded-xl border border-rose-200 bg-rose-50/60">
                  <div className="flex items-start gap-2">
                    <XCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                    <div className="space-y-1">
                      <div className="text-xs sm:text-sm font-semibold text-rose-950">
                        {cond.ruleDescription}
                      </div>
                      <div className="text-[11px] sm:text-xs text-rose-800">
                        <span className="font-semibold">Reason:</span> {cond.reason}
                      </div>
                      <div className="text-[10px] sm:text-[11px] text-rose-700/90 italic bg-white/70 p-2 rounded-lg border border-rose-200/50 mt-1">
                        "{cond.guidelineQuote}"
                      </div>
                    </div>
                  </div>
                </div>
              ))}

              {/* Unknown Conditions */}
              {unknownConditions.map((cond, idx) => (
                <div key={idx} className="p-3 sm:p-3.5 rounded-xl border border-amber-200 bg-amber-50/60">
                  <div className="flex items-start gap-2">
                    <HelpCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                    <div className="space-y-1">
                      <div className="text-xs sm:text-sm font-semibold text-amber-950">
                        {cond.ruleDescription}
                      </div>
                      <div className="text-[11px] sm:text-xs text-amber-800">
                        <span className="font-semibold">Status:</span> {cond.reason}
                      </div>
                      <div className="text-[10px] sm:text-[11px] text-amber-700/90 italic bg-white/70 p-2 rounded-lg border border-amber-200/50 mt-1">
                        "{cond.guidelineQuote}"
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Section 3: Required Documents & Application Steps */}
          <div className="border border-slate-200 rounded-2xl p-4 sm:p-5 space-y-4">
            <h3 className="text-xs sm:text-sm font-bold text-slate-900 flex items-center gap-2">
              <FileText className="w-4 h-4 text-orange-600 shrink-0" />
              <span>Mandatory Documents & How to Obtain</span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {scheme.required_documents.map((doc, idx) => (
                <div key={idx} className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs space-y-1">
                  <div className="font-bold text-slate-900">{doc.name}</div>
                  <div className="text-slate-600">{doc.detail}</div>
                  <div className="text-[11px] text-orange-700 pt-0.5">
                    <span className="font-semibold">Where to get:</span> {doc.where_to_get}
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-2">
              <h4 className="text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-2">
                Official Application Steps
              </h4>
              <ol className="list-decimal list-inside space-y-1.5 text-xs text-slate-700">
                {scheme.application_steps.map((step, idx) => (
                  <li key={idx} className="leading-relaxed">{step}</li>
                ))}
              </ol>
            </div>
          </div>

          {/* Section 4: Source Verification & Reviewer Attribution */}
          <div className="bg-slate-100 rounded-xl p-3.5 sm:p-4 text-xs text-slate-600 space-y-1.5 border border-slate-200">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-2">
              <div className="flex items-center gap-1.5 text-slate-900 font-semibold truncate">
                <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                <span className="truncate">Source: {scheme.source_guideline}</span>
              </div>
              <div className="flex items-center gap-1 text-slate-500 text-[11px]">
                <Calendar className="w-3.5 h-3.5 shrink-0" />
                <span>Verified: {scheme.last_verified_date}</span>
              </div>
            </div>
            <div className="flex items-center gap-1 text-slate-500 text-[11px]">
              <UserCheck className="w-3.5 h-3.5 text-blue-600 shrink-0" />
              <span>Reviewer: {scheme.reviewer}</span>
            </div>
          </div>
        </div>

        {/* Modal Footer Controls - Full width stacked on mobile */}
        <div className="p-3 sm:p-4 bg-slate-50 border-t border-slate-200 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5">
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenChecklist(scheme);
            }}
            className="flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl border border-emerald-600 text-emerald-700 bg-emerald-50 hover:bg-emerald-100 text-xs font-bold transition text-center"
          >
            <CheckSquare className="w-4 h-4" />
            <span>Open Application Readiness Checklist</span>
          </button>

          <a
            href={scheme.official_url}
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-xl bg-orange-600 hover:bg-orange-700 text-white text-xs font-bold transition shadow-md shadow-orange-600/20 text-center"
          >
            <span>Apply on Official Portal</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
}
