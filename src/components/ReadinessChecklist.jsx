import React from 'react';
import { 
  CheckSquare, 
  Printer, 
  HelpCircle, 
  CheckCircle2,
  ExternalLink
} from 'lucide-react';

export function ReadinessChecklist({ 
  selectedScheme, 
  schemes, 
  onSelectScheme, 
  checkedDocs, 
  setCheckedDocs, 
  onPrintReport 
}) {
  const activeScheme = selectedScheme || schemes[0];
  const docs = activeScheme?.required_documents || [];
  
  const toggleDoc = (docId) => {
    setCheckedDocs(prev => ({
      ...prev,
      [docId]: !prev[docId]
    }));
  };

  const completedCount = docs.filter(d => checkedDocs[d.id]).length;
  const totalCount = docs.length;
  const readinessPercent = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  return (
    <div className="space-y-6">
      {/* 1. Unified Editorial Header Bar (All controls in ONE balanced bar) */}
      <div className="bg-white border border-slate-200 p-5 sm:p-6 shadow-xs flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-widest text-[#EE3E23] flex items-center gap-1.5">
            <CheckSquare className="w-3.5 h-3.5" />
            <span>Application Readiness Tracker</span>
          </span>
          <h1 className="text-xl sm:text-2xl font-bold text-[#11223E] mt-1">
            Document Preparation &amp; Verification Checklist
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Check off documents you already hold. Pending items provide step-by-step guidance to avoid bank rejections.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-end gap-3 shrink-0">
          <div className="min-w-[240px] sm:min-w-[280px]">
            <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">
              Active Scheme:
            </label>
            <select
              value={activeScheme?.id}
              onChange={(e) => {
                const found = schemes.find(s => s.id === e.target.value);
                if (found) onSelectScheme(found);
              }}
              className="w-full px-3.5 py-2 border border-slate-300 text-xs sm:text-sm font-semibold text-[#11223E] bg-white focus:outline-none focus:border-[#0B1E3D]"
            >
              {schemes.map(s => (
                <option key={s.id} value={s.id}>{s.name}</option>
              ))}
            </select>
          </div>

          <button
            type="button"
            onClick={onPrintReport}
            className="flex items-center justify-center gap-2 px-4 py-2.5 bg-[#0B1E3D] hover:bg-[#15315e] text-white text-xs font-semibold transition focus:outline-none whitespace-nowrap"
          >
            <Printer className="w-3.5 h-3.5 text-[#EE3E23]" />
            <span>Print / PDF Summary</span>
          </button>
        </div>
      </div>

      {/* 2. Balanced 12-Column Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* LEFT 8 COLUMNS: Checklist Rows */}
        <div className="lg:col-span-8 space-y-3">
          {docs.map((doc) => {
            const isDone = !!checkedDocs[doc.id];
            return (
              <div
                key={doc.id}
                onClick={() => toggleDoc(doc.id)}
                className={`p-4 sm:p-5 border transition cursor-pointer select-none ${
                  isDone
                    ? "bg-emerald-50/60 border-emerald-300"
                    : "bg-white border-slate-200 hover:border-slate-300 shadow-xs"
                }`}
              >
                <div className="flex items-start gap-3.5">
                  <div className="mt-0.5 shrink-0">
                    {isDone ? (
                      <div className="w-5 h-5 bg-emerald-600 text-white flex items-center justify-center">
                        <CheckCircle2 className="w-4 h-4" />
                      </div>
                    ) : (
                      <div className="w-5 h-5 border-2 border-slate-300 bg-white"></div>
                    )}
                  </div>

                  <div className="flex-1 space-y-1.5 min-w-0">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className={`text-sm font-bold ${isDone ? "text-emerald-950 line-through opacity-75" : "text-[#11223E]"}`}>
                        {doc.name}
                      </span>
                      <span className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 shrink-0 ${
                        isDone ? "bg-emerald-200/80 text-emerald-900" : "bg-[#EE3E23]/10 text-[#EE3E23]"
                      }`}>
                        {isDone ? "Ready" : "Pending"}
                      </span>
                    </div>

                    <p className="text-xs text-slate-600 leading-relaxed">
                      {doc.detail}
                    </p>

                    <div className="pt-1">
                      <div className="inline-flex items-center gap-1.5 text-[11px] text-slate-700 bg-[#F7F8FA] px-2.5 py-1 border border-slate-200">
                        <span className="font-bold text-[#11223E] shrink-0">How to obtain:</span>
                        <span>{doc.where_to_get}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* RIGHT 4 COLUMNS: Readiness Score & Milestones Sidebar */}
        <div className="lg:col-span-4 space-y-5">
          {/* Dark Navy Readiness Score Card */}
          <div className="bg-[#0B1E3D] p-6 text-white shadow-md space-y-4">
            <div className="text-[11px] font-bold uppercase tracking-widest text-[#EE3E23]">
              {activeScheme?.name}
            </div>

            <div className="flex items-end justify-between border-b border-white/10 pb-4">
              <div>
                <div className="text-4xl font-black text-white font-mono">
                  {readinessPercent}%
                </div>
                <div className="text-xs text-slate-300 mt-1">
                  {readinessPercent === 100 ? "Ready for Application" : "Preparation In Progress"}
                </div>
              </div>
              <div className="text-right text-xs font-semibold text-emerald-400">
                {completedCount} / {totalCount} Docs
              </div>
            </div>

            <div className="w-full bg-white/10 h-2 overflow-hidden">
              <div 
                className="bg-[#EE3E23] h-full transition-all duration-500 ease-out"
                style={{ width: `${readinessPercent}%` }}
              ></div>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed">
              {readinessPercent === 100 
                ? "Outstanding! You have all prerequisite documents marked ready for direct submission." 
                : "Tick off each verified document on the left to reach 100% bank submission readiness."}
            </p>

            {activeScheme?.official_url && (
              <a
                href={activeScheme.official_url}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-1.5 w-full py-2.5 bg-[#EE3E23] hover:bg-[#d63219] text-white text-xs font-semibold transition"
              >
                <span>Open Official Portal</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
          </div>

          {/* Next Application Milestones */}
          <div className="bg-[#F7F5F0] border border-amber-900/15 p-5 text-[#11223E] space-y-2 text-xs">
            <h4 className="font-bold flex items-center gap-1.5 text-[#B46E41]">
              <HelpCircle className="w-4 h-4 shrink-0" />
              <span>Next Application Milestones</span>
            </h4>
            <p className="text-[11px] leading-relaxed text-slate-600">
              Once your documents are in order, visit the verified Partner Bank Branch or District Industries Centre (DIC) in our <strong>Partners</strong> directory. Always carry 2 sets of self-attested photocopies alongside originals.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}
