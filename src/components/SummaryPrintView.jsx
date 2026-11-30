import React from 'react';
import { Printer, ArrowLeft, ShieldCheck, CheckCircle2, XCircle, HelpCircle, Building2, ExternalLink } from 'lucide-react';

export function SummaryPrintView({ 
  profile, 
  evaluations, 
  checkedDocs, 
  partners, 
  onBack 
}) {
  const currentDate = new Date().toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });

  const topEvaluations = evaluations.slice(0, 4);

  return (
    <div className="max-w-4xl mx-auto p-4 sm:p-8 bg-white min-h-screen text-slate-900">
      {/* Action controls (Hidden during print) */}
      <div className="no-print flex items-center justify-between pb-6 mb-6 border-b border-slate-200">
        <button
          onClick={onBack}
          className="flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-300 text-slate-700 text-xs font-bold hover:bg-slate-50 transition"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Dashboard</span>
        </button>

        <button
          onClick={() => window.print()}
          className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-orange-600 hover:bg-orange-700 text-white text-xs sm:text-sm font-bold shadow-lg shadow-orange-600/20 transition"
        >
          <Printer className="w-4 h-4" />
          <span>Print / Save as PDF</span>
        </button>
      </div>

      {/* Official Formal Document Header */}
      <div className="border-b-2 border-slate-900 pb-5 mb-6">
        <div className="flex items-start justify-between">
          <div>
            <div className="text-[11px] font-bold uppercase tracking-widest text-slate-500">
              Smart India Hackathon 2026 | Problem Statement SIH26092
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 mt-1">
              UdyamSathi Scheme Matching & Readiness Summary
            </h1>
            <p className="text-xs text-slate-600 mt-0.5">
              Verified Public Scheme Discovery for Marginalized & Micro-Entrepreneurs
            </p>
          </div>
          <div className="text-right text-xs text-slate-500">
            <div><strong>Report Date:</strong> {currentDate}</div>
            <div className="font-mono text-[10px] text-slate-400">ID: SIH-{Math.random().toString(36).substring(2, 8).toUpperCase()}</div>
          </div>
        </div>
      </div>

      {/* 1. Profile Summary (Without personal identifiers as per Section 4.6) */}
      <div className="mb-6">
        <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500 border-b pb-1 mb-2">
          1. Entrepreneur Profile Summary (Non-PII)
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-slate-50 p-3 rounded-xl border border-slate-200 text-xs">
          <div>
            <span className="text-slate-400 block">Social Category:</span>
            <strong className="text-slate-800">{profile.social_category || "Not Specified"}</strong>
          </div>
          <div>
            <span className="text-slate-400 block">Gender:</span>
            <strong className="text-slate-800 capitalize">{profile.gender || "Not Specified"}</strong>
          </div>
          <div>
            <span className="text-slate-400 block">Enterprise Stage:</span>
            <strong className="text-slate-800 capitalize">{profile.business_stage || "Not Specified"}</strong>
          </div>
          <div>
            <span className="text-slate-400 block">Industry Sector:</span>
            <strong className="text-slate-800 capitalize">{profile.sector ? profile.sector.replace(/_/g, " ") : "Not Specified"}</strong>
          </div>
          <div>
            <span className="text-slate-400 block">Operating State:</span>
            <strong className="text-slate-800">{profile.state || "All India"}</strong>
          </div>
          <div>
            <span className="text-slate-400 block">District:</span>
            <strong className="text-slate-800">{profile.district || "General"}</strong>
          </div>
          <div>
            <span className="text-slate-400 block">Annual Income:</span>
            <strong className="text-slate-800">
              {profile.annual_income ? `₹${profile.annual_income.toLocaleString('en-IN')}` : "Not Specified"}
            </strong>
          </div>
          <div>
            <span className="text-slate-400 block">Udyam MSME Status:</span>
            <strong className="text-slate-800">{profile.udyam_registered ? "Registered" : "Not Registered"}</strong>
          </div>
        </div>
      </div>

      {/* 2 & 3. Top Matched Schemes with Condition Breakdown */}
      <div className="mb-6">
        <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500 border-b pb-1 mb-3">
          2 & 3. Evaluated Scheme Matches & Rule Breakdown
        </h2>
        <div className="space-y-4">
          {topEvaluations.map((ev, idx) => (
            <div key={idx} className="border border-slate-300 rounded-xl p-4 text-xs space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="font-bold text-sm text-slate-900">{ev.scheme.name}</span>
                  <span className="text-slate-500 ml-2">({ev.scheme.agency})</span>
                </div>
                <span className={`px-2.5 py-0.5 rounded-full font-bold uppercase text-[10px] ${
                  ev.status === "likely_eligible"
                    ? "bg-emerald-100 text-emerald-800"
                    : ev.status === "partially_matched"
                    ? "bg-amber-100 text-amber-800"
                    : "bg-rose-100 text-rose-800"
                }`}>
                  {ev.statusLabel}
                </span>
              </div>

              <p className="text-slate-700">{ev.scheme.benefits_summary}</p>

              {/* Conditions List */}
              <div className="pt-2 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-2 gap-2">
                <div>
                  <span className="font-bold text-emerald-800 block mb-1">Satisfied Conditions ({ev.matchedCount}):</span>
                  <ul className="list-disc list-inside space-y-0.5 text-slate-600">
                    {ev.matchedConditions.map((c, i) => (
                      <li key={i}>{c.ruleDescription}</li>
                    ))}
                  </ul>
                </div>

                {ev.unmatchedCount > 0 && (
                  <div>
                    <span className="font-bold text-rose-800 block mb-1">Unmet Conditions ({ev.unmatchedCount}):</span>
                    <ul className="list-disc list-inside space-y-0.5 text-slate-600">
                      {ev.unmatchedConditions.map((c, i) => (
                        <li key={i}>{c.ruleDescription}: {c.reason}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {ev.unknownCount > 0 && (
                  <div>
                    <span className="font-bold text-amber-800 block mb-1">Unknown Conditions ({ev.unknownCount}):</span>
                    <ul className="list-disc list-inside space-y-0.5 text-slate-600">
                      {ev.unknownConditions.map((c, i) => (
                        <li key={i}>{c.ruleDescription}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              <div className="text-[11px] text-slate-400 pt-1 flex justify-between">
                <span>Official Link: {ev.scheme.official_url}</span>
                <span>Last Verified: {ev.scheme.last_verified_date}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 4. Document Readiness Checklist */}
      <div className="mb-6">
        <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500 border-b pb-1 mb-2">
          4. Document Checklist Status
        </h2>
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs">
          <div className="grid grid-cols-2 gap-2">
            {[
              { id: "id_proof", name: "Proof of Identity (Aadhaar / Voter ID)" },
              { id: "caste_cert", name: "Caste / Social Category Certificate" },
              { id: "udyam_reg", name: "Udyam MSME Online Registration" },
              { id: "project_report", name: "Detailed Project Report (DPR) / Quotations" },
              { id: "bank_statement", name: "Bank Passbook / Statements (6 Months)" },
              { id: "address_proof", name: "Proof of Residence / Business Address" }
            ].map((item) => (
              <div key={item.id} className="flex items-center gap-2">
                <span className={`w-3.5 h-3.5 rounded flex items-center justify-center font-bold text-[9px] ${
                  checkedDocs[item.id] ? "bg-emerald-600 text-white" : "border border-slate-400 bg-white"
                }`}>
                  {checkedDocs[item.id] ? "✓" : ""}
                </span>
                <span className={checkedDocs[item.id] ? "text-slate-800 font-semibold" : "text-slate-500"}>
                  {item.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 5. Nearest Verified Public Channel Partners */}
      <div className="mb-6">
        <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500 border-b pb-1 mb-2">
          5. Verified Partner Offices to Approach
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          {partners.slice(0, 2).map(p => (
            <div key={p.id} className="border border-slate-200 p-2.5 rounded-lg bg-slate-50/50">
              <strong className="text-slate-900 block">{p.name}</strong>
              <span className="text-slate-500 block">{p.address}</span>
              <span className="text-slate-600 block mt-1">Phone: {p.phone} | Web: {p.website}</span>
            </div>
          ))}
        </div>
      </div>

      {/* 7. Official Legal Disclaimer and Timestamp (Report Section 4.6 requirement) */}
      <div className="border-t-2 border-slate-900 pt-4 text-[11px] text-slate-500 leading-relaxed">
        <strong>Important Statutory Disclaimer:</strong> This summary was generated automatically by the UdyamSathi SIH26092 prototype rule engine on {currentDate}. It is intended exclusively for guidance and preliminary application readiness. Neither this summary nor the AI explanation layer constitutes an official sanction, approval, or formal underwriting decision. Application evaluation and final sanction rest exclusively with the designated Government departments, Nodal agencies, and authorized lending bank branches.
      </div>
    </div>
  );
}

