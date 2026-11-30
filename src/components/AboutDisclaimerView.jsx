import React from 'react';
import { 
  ShieldCheck, 
  Scale, 
  Layers, 
  HelpCircle, 
  Target, 
  HeartHandshake, 
  ExternalLink,
  BookOpen,
  Lock,
  Cpu
} from 'lucide-react';

export function AboutDisclaimerView() {
  return (
    <div className="max-w-4xl mx-auto space-y-6 sm:space-y-8 animate-fadeIn">
      {/* Title Banner */}
      <div className="bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-8 border border-slate-200 shadow-xs space-y-2 sm:space-y-3">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-orange-600">
          <BookOpen className="w-4 h-4 shrink-0" />
          <span>Smart India Hackathon 2026 · Problem Statement SIH26092</span>
        </div>
        <h1 className="text-xl sm:text-3xl font-black text-slate-900 leading-tight">
          AI-Powered Scheme Matching & Application Readiness for Marginalized Entrepreneurs
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
          Bridging the critical information gap for SC/ST, OBC, Women, Minorities, Divyangjan, Artisans, and Rural Micro-Entrepreneurs through transparent rule-based eligibility and source-grounded AI guidance.
        </p>
      </div>

      {/* Core Principles: Deterministic Engine vs AI */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 sm:gap-4">
        <div className="bg-white rounded-2xl p-4 sm:p-6 border border-slate-200 shadow-xs space-y-2">
          <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center shrink-0">
            <Scale className="w-4 h-4 sm:w-5 sm:h-5" />
          </div>
          <h3 className="text-sm sm:text-base font-bold text-slate-900">Deterministic Rule Engine</h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            Eligibility decisions are strictly calculated by a transparent rule engine evaluated against official published guidelines. Every decision traces directly to a verified guideline clause. The AI model <strong>never</strong> makes the eligibility decision.
          </p>
        </div>

        <div className="bg-white rounded-2xl p-4 sm:p-6 border border-slate-200 shadow-xs space-y-2">
          <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center shrink-0">
            <Cpu className="w-4 h-4 sm:w-5 sm:h-5" />
          </div>
          <h3 className="text-sm sm:text-base font-bold text-slate-900">Source-Grounded AI (RAG)</h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            The AI assistant's role is strictly limited to explaining results in simple English and Hindi, answering follow-up queries using verified scheme text, and directing applicants to official portals. It never fabricates answers or promises loan approvals.
          </p>
        </div>
      </div>

      {/* Section 19: Ethics, Privacy and Responsible AI (DPDP Act 2023) */}
      <div className="bg-white rounded-2xl p-4 sm:p-6 border border-slate-200 shadow-xs space-y-3 sm:space-y-4">
        <div className="flex items-center gap-2 text-emerald-700 font-bold text-sm sm:text-base">
          <ShieldCheck className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" />
          <span>Ethics, Privacy & Digital Personal Data Protection (DPDP) Act 2023</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-slate-600">
          <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-1">
            <strong className="text-slate-900 block font-semibold">Data Minimization</strong>
            <span>We collect only high-level criteria (social category, sector, age bracket, state). No Aadhaar or bank account numbers are collected.</span>
          </div>
          <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-1">
            <strong className="text-slate-900 block font-semibold">Honest Uncertainty</strong>
            <span>Skipped answers become "Unknown" rather than assuming or guessing, preventing incorrect disqualifications.</span>
          </div>
          <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-1">
            <strong className="text-slate-900 block font-semibold">Session-Only Storage</strong>
            <span>Profile responses remain in the browser session. No tracking cookies or commercial data-sharing brokers.</span>
          </div>
        </div>
      </div>

      {/* Section 15.2: UN Sustainable Development Goals (SDG) Alignment */}
      <div className="bg-white rounded-2xl p-4 sm:p-6 border border-slate-200 shadow-xs space-y-3 sm:space-y-4">
        <div className="flex items-center gap-2 text-slate-900 font-bold text-sm sm:text-base">
          <Target className="w-4 h-4 sm:w-5 sm:h-5 text-orange-600 shrink-0" />
          <span>Alignment with UN Sustainable Development Goals (SDGs)</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          <div className="border border-red-200 bg-red-50/50 p-3.5 rounded-xl space-y-1">
            <div className="flex items-center gap-2">
              <span className="w-5 h-5 rounded bg-red-600 text-white font-bold flex items-center justify-center text-[10px] shrink-0">1</span>
              <strong className="text-red-950 font-bold">SDG 1: No Poverty</strong>
            </div>
            <p className="text-red-900/80 leading-relaxed text-[11px]">
              Enabling vulnerable micro-entrepreneurs to access capital subsidies and micro-loans for sustainable income.
            </p>
          </div>

          <div className="border border-amber-200 bg-amber-50/50 p-3.5 rounded-xl space-y-1">
            <div className="flex items-center gap-2">
              <span className="w-5 h-5 rounded bg-amber-700 text-white font-bold flex items-center justify-center text-[10px] shrink-0">8</span>
              <strong className="text-amber-950 font-bold">SDG 8: Decent Work</strong>
            </div>
            <p className="text-amber-900/80 leading-relaxed text-[11px]">
              Supporting formalization, Udyam registration, and collateral-free enterprise credit across traditional trades.
            </p>
          </div>

          <div className="border border-pink-200 bg-pink-50/50 p-3.5 rounded-xl space-y-1">
            <div className="flex items-center gap-2">
              <span className="w-5 h-5 rounded bg-pink-600 text-white font-bold flex items-center justify-center text-[10px] shrink-0">10</span>
              <strong className="text-pink-950 font-bold">SDG 10: Reduced Inequalities</strong>
            </div>
            <p className="text-pink-900/80 leading-relaxed text-[11px]">
              Directly targeting historically marginalized groups (SC/ST, OBC, Women, Divyangjan) to eliminate barriers.
            </p>
          </div>
        </div>
      </div>

      {/* Section 18: Limitations & Assumptions */}
      <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 sm:p-6 text-amber-950 space-y-2 text-xs leading-relaxed">
        <h3 className="font-bold text-xs sm:text-sm text-amber-900 flex items-center gap-1.5">
          <HelpCircle className="w-4 h-4 shrink-0" />
          <span>Statutory Limitations & Platform Assumptions</span>
        </h3>
        <ul className="list-disc list-inside space-y-1 text-amber-900 text-[11px] sm:text-xs">
          <li><strong>Guidance Only:</strong> The platform does not submit applications or sanction loans. Users apply directly on official government portals (e.g., standupmitra.in, pmvishwakarma.gov.in).</li>
          <li><strong>Discretion of Lending Authority:</strong> Banks and State Channelising Agencies evaluate commercial feasibility and applicant creditworthiness independently.</li>
          <li><strong>Public Data Boundaries:</strong> Real-time branch NPA ratios or live district fund quotas are internal banking data not published publicly.</li>
        </ul>
      </div>
    </div>
  );
}
