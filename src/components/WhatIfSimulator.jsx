import React, { useState } from 'react';
import { Sliders, RefreshCw, Sparkles, Check, ArrowUpRight, Info } from 'lucide-react';

export function WhatIfSimulator({ profile, setProfile, originalProfile, onReset }) {
  const [isOpen, setIsOpen] = useState(false);

  const toggleField = (field, val1, val2) => {
    setProfile(prev => ({
      ...prev,
      [field]: prev[field] === val1 ? val2 : val1
    }));
  };

  const setIncome = (amount) => {
    setProfile(prev => ({ ...prev, annual_income: amount }));
  };

  // Compare diffs with original profile
  const hasModifications = JSON.stringify(profile) !== JSON.stringify(originalProfile);

  return (
    <div className="bg-gradient-to-r from-orange-50 via-amber-50 to-orange-50/60 border border-orange-200 rounded-2xl p-3.5 sm:p-5 shadow-xs mb-6 sm:mb-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
        <div className="flex items-start gap-3">
          <div className="p-2 sm:p-2.5 rounded-xl bg-orange-600 text-white shadow-md shadow-orange-500/20 shrink-0">
            <Sliders className="w-4 h-4 sm:w-5 sm:h-5" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
              <h3 className="font-bold text-slate-900 text-sm sm:text-base">
                Interactive "What-If" Scenario Simulator
              </h3>
              <span className="bg-orange-200 text-orange-900 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase">
                Live
              </span>
            </div>
            <p className="text-[11px] sm:text-xs text-slate-600 mt-0.5 leading-snug">
              Tweak parameters to observe in real-time how scheme eligibility updates.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto w-full sm:w-auto">
          {hasModifications && (
            <button
              type="button"
              onClick={onReset}
              className="flex-1 sm:flex-none flex items-center justify-center gap-1 px-3 py-1.5 rounded-xl border border-slate-300 bg-white text-slate-700 text-xs font-semibold hover:bg-slate-50 transition shadow-xs"
              title="Reset to Original Profile"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="flex-1 sm:flex-none flex items-center justify-center gap-1.5 px-3.5 sm:px-4 py-2 rounded-xl bg-orange-600 hover:bg-orange-700 text-white text-xs font-bold transition shadow-md shadow-orange-600/20 whitespace-nowrap"
          >
            <Sliders className="w-3.5 h-3.5" />
            <span>{isOpen ? "Hide Controls" : "What-If Controls"}</span>
          </button>
        </div>
      </div>

      {/* Expanded Controls Drawer */}
      {isOpen && (
        <div className="mt-4 pt-4 border-t border-orange-200/80 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 animate-fadeIn">
          {/* Simulation 1: Registrations & Formalization */}
          <div className="bg-white/90 backdrop-blur rounded-xl p-3 sm:p-3.5 border border-orange-200/60 shadow-xs space-y-2">
            <span className="text-[11px] font-bold text-slate-800 uppercase tracking-wider block">
              1. Business Formalization
            </span>
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs text-slate-700">Udyam Certificate:</span>
              <button
                type="button"
                onClick={() => setProfile(prev => ({ ...prev, udyam_registered: !prev.udyam_registered }))}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold transition ${
                  profile.udyam_registered 
                    ? "bg-emerald-600 text-white" 
                    : "bg-slate-200 text-slate-700 hover:bg-slate-300"
                }`}
              >
                {profile.udyam_registered ? "Registered (Yes)" : "Not Registered"}
              </button>
            </div>
            <p className="text-[11px] text-slate-500 leading-snug">
              Unlocks CGTMSE credit guarantee and NSSH subsidies.
            </p>
          </div>

          {/* Simulation 2: Income Ceiling Check */}
          <div className="bg-white/90 backdrop-blur rounded-xl p-3 sm:p-3.5 border border-orange-200/60 shadow-xs space-y-2">
            <span className="text-[11px] font-bold text-slate-800 uppercase tracking-wider block">
              2. Annual Household Income
            </span>
            <div className="flex flex-wrap gap-1.5">
              {[
                { label: "₹1.5 Lakh", val: 150000 },
                { label: "₹2.8 Lakh (< ₹3L)", val: 280000 },
                { label: "₹6.0 Lakh", val: 600000 },
              ].map(inc => (
                <button
                  key={inc.val}
                  type="button"
                  onClick={() => setIncome(inc.val)}
                  className={`text-xs px-2 py-1 rounded-lg font-medium transition ${
                    profile.annual_income === inc.val
                      ? "bg-orange-600 text-white font-bold"
                      : "bg-slate-100 hover:bg-slate-200 text-slate-700"
                  }`}
                >
                  {inc.label}
                </button>
              ))}
            </div>
            <p className="text-[11px] text-slate-500 leading-snug">
              NSFDC, NBCFDC & NMDFC require family income ≤ ₹3 Lakhs.
            </p>
          </div>

          {/* Simulation 3: Category & Gender Tweak */}
          <div className="bg-white/90 backdrop-blur rounded-xl p-3 sm:p-3.5 border border-orange-200/60 shadow-xs space-y-2 sm:col-span-2 lg:col-span-1">
            <span className="text-[11px] font-bold text-slate-800 uppercase tracking-wider block">
              3. Demographics & Stage
            </span>
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs text-slate-700">Woman Entrepreneur:</span>
              <button
                type="button"
                onClick={() => toggleField("gender", "female", "male")}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold transition ${
                  profile.gender === "female" 
                    ? "bg-pink-600 text-white" 
                    : "bg-slate-200 text-slate-700"
                }`}
              >
                {profile.gender === "female" ? "Yes (Woman)" : "No (Male)"}
              </button>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs text-slate-700">Greenfield (New Unit):</span>
              <button
                type="button"
                onClick={() => toggleField("business_stage", "new", "existing")}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold transition ${
                  profile.business_stage === "new" 
                    ? "bg-blue-600 text-white" 
                    : "bg-slate-200 text-slate-700"
                }`}
              >
                {profile.business_stage === "new" ? "New Project" : "Existing Unit"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
