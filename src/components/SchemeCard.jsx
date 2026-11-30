import React from 'react';
import { 
  CheckCircle2, 
  AlertCircle, 
  XCircle, 
  HelpCircle, 
  ExternalLink, 
  ArrowRight, 
  Layers, 
  FileCheck2, 
  Award,
  Sparkles
} from 'lucide-react';

export function SchemeCard({ 
  evaluation, 
  onSelectDetail, 
  onSelectChecklist, 
  onToggleCompare, 
  isComparing = false 
}) {
  const { scheme, status, statusLabel, matchedCount, unmatchedCount, unknownCount, totalRules } = evaluation;

  // Format amount
  const formatAmount = (num) => {
    if (!num) return "Grant / Support";
    if (num >= 10000000) return `₹${(num / 10000000).toFixed(1)} Cr`;
    if (num >= 100000) return `₹${(num / 100000).toFixed(1)} Lakh`;
    return `₹${num.toLocaleString('en-IN')}`;
  };

  const getStatusBadge = () => {
    switch (status) {
      case "likely_eligible":
        return (
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-300 shadow-xs">
            <CheckCircle2 className="w-3 h-3 text-emerald-600 shrink-0" />
            <span>Likely Eligible</span>
          </div>
        );
      case "partially_matched":
        return (
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-amber-100 text-amber-800 border border-amber-300 shadow-xs">
            <HelpCircle className="w-3 h-3 text-amber-600 shrink-0" />
            <span>Partially Matched</span>
          </div>
        );
      case "not_eligible":
      default:
        return (
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-rose-100 text-rose-800 border border-rose-300 shadow-xs">
            <XCircle className="w-3 h-3 text-rose-600 shrink-0" />
            <span>Not Eligible</span>
          </div>
        );
    }
  };

  return (
    <div className={`bg-white border transition-all duration-200 hover:shadow-md flex flex-col justify-between overflow-hidden ${
      status === "likely_eligible" 
        ? "border-emerald-300 shadow-xs" 
        : status === "partially_matched"
        ? "border-amber-200 shadow-xs"
        : "border-slate-200 opacity-95 hover:opacity-100"
    }`}>
      {/* Top Banner with Status and Benefit Type */}
      <div className="p-4 sm:p-5 pb-3">
        <div className="flex flex-wrap items-center justify-between gap-1.5 mb-2.5">
          {getStatusBadge()}

          <div className="flex items-center gap-1.5">
            <span className="capitalize text-[10px] sm:text-[11px] font-semibold tracking-wider px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 uppercase">
              {scheme.benefit_type}
            </span>
            <span className="text-[11px] font-medium text-slate-500">
              {matchedCount}/{totalRules} rules
            </span>
          </div>
        </div>

        {/* Scheme Title & Hindi Name */}
        <h3 className="text-base sm:text-lg font-bold text-slate-900 group-hover:text-orange-600 transition leading-snug">
          {scheme.name}
        </h3>
        {scheme.name_hi && (
          <p className="text-[11px] sm:text-xs text-slate-500 font-medium mt-0.5">{scheme.name_hi}</p>
        )}

        {/* Managing Department */}
        <p className="text-[11px] sm:text-xs text-slate-500 mt-1.5 line-clamp-1">
          {scheme.agency}
        </p>

        {/* Target Group Pill */}
        <div className="mt-2.5 bg-slate-50 border border-slate-200/80 rounded-lg p-2 sm:p-2.5 text-[11px] sm:text-xs text-slate-700">
          <span className="font-semibold text-slate-900">Target Beneficiary: </span>
          <span>{scheme.target_group}</span>
        </div>

        {/* Financial Benefit Highlight */}
        <div className="mt-3 flex items-baseline gap-2">
          <span className="text-lg sm:text-xl font-extrabold text-slate-900">
            {formatAmount(scheme.max_amount)}
          </span>
          <span className="text-[11px] text-slate-500">Max Financial Ceiling</span>
        </div>
        <p className="text-xs text-slate-600 mt-1 line-clamp-2">
          {scheme.benefits_summary}
        </p>

        {/* Transparent Reason Summary */}
        <div className="mt-3 pt-2.5 border-t border-slate-100">
          {status === "likely_eligible" && (
            <div className="text-[11px] sm:text-xs text-emerald-800 bg-emerald-50/60 p-2 rounded-lg border border-emerald-100 flex items-start gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
              <span>Your profile satisfies all verified eligibility conditions.</span>
            </div>
          )}
          {status === "partially_matched" && (
            <div className="text-[11px] sm:text-xs text-amber-800 bg-amber-50/60 p-2 rounded-lg border border-amber-100 flex items-start gap-1.5">
              <HelpCircle className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" />
              <span>{unknownCount} condition(s) unknown due to skipped answers.</span>
            </div>
          )}
          {status === "not_eligible" && unmatchedCount > 0 && (
            <div className="text-[11px] sm:text-xs text-rose-800 bg-rose-50/60 p-2 rounded-lg border border-rose-100 flex items-start gap-1.5">
              <XCircle className="w-3.5 h-3.5 text-rose-600 shrink-0 mt-0.5" />
              <span>{evaluation.unmatchedConditions[0]?.reason || "One or more eligibility criteria were not met."}</span>
            </div>
          )}
        </div>
      </div>

      {/* Card Action Buttons Footer - Responsive layout */}
      <div className="p-3 sm:p-4 bg-[#F7F8FA] border-t border-slate-100 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => onToggleCompare(scheme.id)}
            className={`flex-1 sm:flex-none text-xs px-2.5 py-1.5 border font-medium transition flex items-center justify-center gap-1 focus:outline-none ${
              isComparing 
                ? "bg-[#0B1E3D] text-white border-[#0B1E3D]" 
                : "bg-white text-[#11223E] border-slate-300 hover:border-slate-400"
            }`}
          >
            <Layers className="w-3.5 h-3.5 shrink-0" />
            <span>{isComparing ? "Selected" : "Compare"}</span>
          </button>

          <button
            type="button"
            onClick={() => onSelectChecklist(scheme)}
            className="flex-1 sm:flex-none text-xs px-2.5 py-1.5 border border-slate-300 bg-white hover:border-slate-400 text-[#11223E] font-medium transition flex items-center justify-center gap-1 focus:outline-none"
            title="Open Document Checklist"
          >
            <FileCheck2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
            <span>Checklist</span>
          </button>
        </div>

        <button
          type="button"
          onClick={() => onSelectDetail(evaluation)}
          className="w-full sm:w-auto text-xs px-3.5 py-1.5 bg-[#EE3E23] hover:bg-[#d63219] text-white font-semibold flex items-center justify-center gap-1 transition shadow-2xs focus:outline-none"
        >
          <span>View Rules & Why</span>
          <ArrowRight className="w-3.5 h-3.5 shrink-0" />
        </button>
      </div>
    </div>
  );
}
