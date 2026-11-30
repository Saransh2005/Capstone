import React from 'react';
import { X, Layers, ExternalLink, ShieldCheck, Check, Minus } from 'lucide-react';

export function SchemeComparisonModal({ schemes, onClose, onRemoveScheme }) {
  if (!schemes || schemes.length === 0) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-2 sm:p-4 md:p-6 animate-fadeIn">
      <div className="bg-white rounded-2xl sm:rounded-3xl max-w-5xl w-full shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[92vh]">
        {/* Header */}
        <div className="p-4 sm:p-6 bg-slate-900 text-white flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center gap-2.5 sm:gap-3">
            <div className="p-2 bg-blue-600 rounded-xl text-white shrink-0">
              <Layers className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
            <div>
              <h2 className="text-base sm:text-xl font-bold">Side-by-Side Scheme Comparison</h2>
              <p className="text-[11px] sm:text-xs text-slate-400">Comparing {schemes.length} of 3 selected schemes</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 sm:p-2 rounded-full hover:bg-slate-800 text-slate-400 hover:text-white transition"
          >
            <X className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>
        </div>

        {/* Scroll hint on mobile */}
        <div className="sm:hidden px-4 py-1.5 bg-slate-100 text-[10px] text-slate-500 font-medium text-center border-b border-slate-200">
          👉 Swipe horizontally to view full comparison columns
        </div>

        {/* Comparison Table with enforced minimum width for mobile */}
        <div className="p-3 sm:p-6 overflow-x-auto overflow-y-auto flex-1">
          <table className="w-full min-w-[580px] sm:min-w-[650px] text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-slate-200">
                <th className="p-2.5 sm:p-3 bg-slate-50 font-bold text-slate-700 w-1/4">Criteria / Feature</th>
                {schemes.map(s => (
                  <th key={s.id} className="p-2.5 sm:p-3 bg-slate-100 font-extrabold text-slate-900 text-center relative w-1/4">
                    <button
                      onClick={() => onRemoveScheme(s.id)}
                      className="absolute top-2 right-2 text-slate-400 hover:text-rose-600 transition"
                      title="Remove from comparison"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                    <div className="pr-4 text-xs sm:text-sm">{s.name}</div>
                    <span className="inline-block mt-1 uppercase text-[9px] sm:text-[10px] font-bold px-2 py-0.5 rounded bg-orange-100 text-orange-800">
                      {s.benefit_type}
                    </span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-xs sm:text-sm">
              {/* Row 1: Target Beneficiary */}
              <tr>
                <td className="p-2.5 sm:p-3 font-semibold text-slate-800 bg-slate-50/70">Target Beneficiary</td>
                {schemes.map(s => (
                  <td key={s.id} className="p-2.5 sm:p-3 text-slate-700">
                    {s.target_group}
                  </td>
                ))}
              </tr>

              {/* Row 2: Maximum Financial Limit */}
              <tr>
                <td className="p-2.5 sm:p-3 font-semibold text-slate-800 bg-slate-50/70">Financial Ceiling</td>
                {schemes.map(s => (
                  <td key={s.id} className="p-2.5 sm:p-3 font-extrabold text-slate-900 text-center">
                    {s.max_amount ? `₹${(s.max_amount / 100000).toLocaleString('en-IN')} Lakhs` : "Grants / Kits"}
                  </td>
                ))}
              </tr>

              {/* Row 3: Subsidy / Concession */}
              <tr>
                <td className="p-2.5 sm:p-3 font-semibold text-slate-800 bg-slate-50/70">Subsidy / Rate Benefit</td>
                {schemes.map(s => (
                  <td key={s.id} className="p-2.5 sm:p-3 text-emerald-800 font-medium">
                    {s.subsidy_percentage || "Interest subvention / guarantee"}
                  </td>
                ))}
              </tr>

              {/* Row 4: Collateral Security Required */}
              <tr>
                <td className="p-2.5 sm:p-3 font-semibold text-slate-800 bg-slate-50/70">Third-Party Collateral</td>
                {schemes.map(s => (
                  <td key={s.id} className="p-2.5 sm:p-3 text-center">
                    <span className="inline-flex items-center gap-1 font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded text-xs">
                      <Check className="w-3 h-3" /> No (Exempt)
                    </span>
                  </td>
                ))}
              </tr>

              {/* Row 5: Nodal Agency */}
              <tr>
                <td className="p-2.5 sm:p-3 font-semibold text-slate-800 bg-slate-50/70">Managing Ministry</td>
                {schemes.map(s => (
                  <td key={s.id} className="p-2.5 sm:p-3 text-slate-600 text-xs">
                    {s.agency}
                  </td>
                ))}
              </tr>

              {/* Row 6: Required Documents */}
              <tr>
                <td className="p-2.5 sm:p-3 font-semibold text-slate-800 bg-slate-50/70">Required Documents</td>
                {schemes.map(s => (
                  <td key={s.id} className="p-2.5 sm:p-3">
                    <ul className="list-disc list-inside space-y-0.5 text-xs text-slate-700">
                      {s.required_documents.map((d, i) => (
                        <li key={i}>{d.name}</li>
                      ))}
                    </ul>
                  </td>
                ))}
              </tr>

              {/* Row 7: Official Portal Action */}
              <tr>
                <td className="p-2.5 sm:p-3 font-semibold text-slate-800 bg-slate-50/70">Official Portal</td>
                {schemes.map(s => (
                  <td key={s.id} className="p-2.5 sm:p-3 text-center">
                    <a
                      href={s.official_url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-bold text-orange-600 hover:text-orange-700 underline"
                    >
                      <span>Visit Portal</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>

        {/* Footer */}
        <div className="p-3 sm:p-4 bg-slate-50 border-t border-slate-200 flex justify-end">
          <button
            onClick={onClose}
            className="w-full sm:w-auto px-5 py-2 rounded-xl bg-slate-800 hover:bg-slate-900 text-white text-xs font-bold transition text-center"
          >
            Close Comparison
          </button>
        </div>
      </div>
    </div>
  );
}
