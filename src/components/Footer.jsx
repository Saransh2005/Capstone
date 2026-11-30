import React from 'react';
import { ShieldCheck, HeartHandshake, ExternalLink, Scale, CheckCircle2 } from 'lucide-react';

export function Footer({ setActiveTab, t }) {
  return (
    <footer className="bg-[#06152e] text-slate-400 text-sm border-t border-slate-800">
      {/* Top Disclaimer Highlight Bar */}
      <div className="bg-slate-950/80 border-b border-slate-800/80 py-4 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto flex items-start gap-3">
          <Scale className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
          <p className="text-xs text-slate-300 leading-relaxed">
            <strong className="text-white">Legal Disclaimer:</strong> {t.disclaimerBanner} Output from this rule engine and AI assistant is strictly informational and intended for guidance and application preparation. Official sanction, underwriting, and approval authority rests exclusively with the respective Government Ministries, Department Nodal Agencies, and Lending Bank Branches.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Col 1: Platform Mission */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <span className="font-bold text-lg text-white">Udyam<span className="text-orange-500">Sathi</span></span>
              <span className="bg-slate-800 text-orange-400 text-[10px] px-2 py-0.5 rounded font-mono">SIH26092</span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Empowering SC/ST, OBC, Women, Minorities, Divyangjan, and Rural Micro-Entrepreneurs through transparent, deterministic scheme matching and source-grounded AI guidance.
            </p>
            <div className="flex items-center gap-2 text-xs text-emerald-400 pt-1">
              <ShieldCheck className="w-4 h-4" />
              <span>DPDP Act 2023 · Zero PII Retained</span>
            </div>
          </div>

          {/* Col 2: Quick Navigation */}
          <div>
            <h4 className="font-semibold text-white text-xs uppercase tracking-wider mb-3">Platform Navigation</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => setActiveTab('profile')} className="hover:text-white transition">
                  Guided Eligibility Checker
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('browse')} className="hover:text-white transition">
                  Verified Scheme Directory
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('checklist')} className="hover:text-white transition">
                  Application Readiness Checklist
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('partners')} className="hover:text-white transition">
                  Verified Partner Office Locator
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('admin')} className="hover:text-white transition">
                  Admin Verification Portal
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Official Portals (Grounded Sources) */}
          <div>
            <h4 className="font-semibold text-white text-xs uppercase tracking-wider mb-3">Verified Official Sources</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <a href="https://www.myscheme.gov.in" target="_blank" rel="noreferrer" className="flex items-center gap-1 hover:text-white transition">
                  <span>myScheme Portal (GoI)</span>
                  <ExternalLink className="w-3 h-3 text-slate-500" />
                </a>
              </li>
              <li>
                <a href="https://www.standupmitra.in" target="_blank" rel="noreferrer" className="flex items-center gap-1 hover:text-white transition">
                  <span>Stand-Up India Portal</span>
                  <ExternalLink className="w-3 h-3 text-slate-500" />
                </a>
              </li>
              <li>
                <a href="https://pmvishwakarma.gov.in" target="_blank" rel="noreferrer" className="flex items-center gap-1 hover:text-white transition">
                  <span>PM Vishwakarma Portal</span>
                  <ExternalLink className="w-3 h-3 text-slate-500" />
                </a>
              </li>
              <li>
                <a href="https://kviconline.gov.in/pmegpeportal" target="_blank" rel="noreferrer" className="flex items-center gap-1 hover:text-white transition">
                  <span>PMEGP e-Portal (KVIC)</span>
                  <ExternalLink className="w-3 h-3 text-slate-500" />
                </a>
              </li>
              <li>
                <a href="https://udyamregistration.gov.in" target="_blank" rel="noreferrer" className="flex items-center gap-1 hover:text-white transition">
                  <span>Udyam Free Registration</span>
                  <ExternalLink className="w-3 h-3 text-slate-500" />
                </a>
              </li>
            </ul>
          </div>

          {/* Col 4: SDG Alignment & Hackathon */}
          <div>
            <h4 className="font-semibold text-white text-xs uppercase tracking-wider mb-3">UN SDG Alignment</h4>
            <div className="space-y-2 text-xs">
              <div className="flex items-center gap-2 p-1.5 rounded bg-slate-800/60 border border-slate-700/50">
                <span className="w-5 h-5 rounded bg-red-600 text-white font-bold text-[10px] flex items-center justify-center shrink-0">1</span>
                <span className="text-slate-300">SDG 1: No Poverty</span>
              </div>
              <div className="flex items-center gap-2 p-1.5 rounded bg-slate-800/60 border border-slate-700/50">
                <span className="w-5 h-5 rounded bg-amber-700 text-white font-bold text-[10px] flex items-center justify-center shrink-0">8</span>
                <span className="text-slate-300">SDG 8: Decent Work & Economic Growth</span>
              </div>
              <div className="flex items-center gap-2 p-1.5 rounded bg-slate-800/60 border border-slate-700/50">
                <span className="w-5 h-5 rounded bg-pink-600 text-white font-bold text-[10px] flex items-center justify-center shrink-0">10</span>
                <span className="text-slate-300">SDG 10: Reduced Inequalities</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-8 pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© 2026 UdyamSathi · Smart India Hackathon (SIH26092) Project Submission.</p>
          <div className="flex items-center gap-4">
            <button onClick={() => setActiveTab('about')} className="hover:text-slate-300">About & Ethics</button>
            <span>·</span>
            <button onClick={() => setActiveTab('about')} className="hover:text-slate-300">Privacy Policy</button>
            <span>·</span>
            <button onClick={() => setActiveTab('admin')} className="hover:text-slate-300">Admin Login</button>
          </div>
        </div>
      </div>
    </footer>
  );
}

