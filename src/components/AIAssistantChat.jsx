import React, { useState, useRef, useEffect } from 'react';
import { 
  Sparkles, 
  Send, 
  X, 
  Bot, 
  User, 
  ShieldCheck, 
  ExternalLink, 
  HelpCircle, 
  Globe2, 
  CornerDownLeft,
  AlertCircle
} from 'lucide-react';
import { askAiAssistant } from '../services/api';

export function AIAssistantChat({ 
  isOpen, 
  onClose, 
  schemes, 
  userProfile, 
  language = "en" 
}) {
  const [messages, setMessages] = useState([
    {
      id: "welcome",
      sender: "assistant",
      text: language === "hi"
        ? "नमस्ते! मैं उद्यम साथी एआई सहायक हूँ। मैं केवल भारत सरकार के सत्यापित योजना दिशानिर्देशों के आधार पर आपके प्रश्नों के उत्तर देता हूँ। मैं कभी भी अनधिकृत वादे या ऋण स्वीकृति की झूठी गारंटी नहीं देता।"
        : "Hello! I am your UdyamSathi AI Scheme Assistant. I answer questions strictly grounded in verified Government scheme guidelines and official notifications. Ask me anything about eligibility criteria, required documents, or application channels.",
      citations: [
        { title: "myScheme Official Portal", url: "https://www.myscheme.gov.in", verifiedDate: "2026-11-01" }
      ]
    }
  ]);
  const [inputValue, setInputValue] = useState("");
  const [chatLanguage, setChatLanguage] = useState(language);
  const [isTyping, setIsTyping] = useState(false);

  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const samplePrompts = [
    { label: "Stand-Up India Rules", text: "Why am I eligible or not eligible for Stand-Up India?" },
    { label: "Collateral Exemption", text: "Do I need collateral security for PMMY or CGTMSE loans?" },
    { label: "PM Vishwakarma 18 Crafts", text: "What are the 18 traditional crafts under PM Vishwakarma?" },
    { label: "PMEGP Subsidy Rates", text: "What is the margin money subsidy for special categories under PMEGP?" },
    { label: "हिंदी में प्रश्न", text: "क्या मुझे मुद्रा योजना में बिना गारंटी लोन मिल सकता है?" }
  ];

  const handleSend = async (textToSend = inputValue) => {
    const query = textToSend.trim();
    if (!query) return;

    // Add user message
    const userMsgId = `user-${Date.now()}`;
    setMessages(prev => [...prev, { id: userMsgId, sender: "user", text: query }]);
    setInputValue("");
    setIsTyping(true);

    try {
      // Call grounded RAG assistant via MERN API (with local fallback)
      const response = await askAiAssistant({
        query,
        language: chatLanguage,
        profile: userProfile,
        schemes
      });

      setMessages(prev => [
        ...prev,
        {
          id: `bot-${Date.now()}`,
          sender: "assistant",
          text: response.text,
          citations: response.citations || [],
          isRefusal: response.isRefusalOrGuardrail
        }
      ]);
    } catch (err) {
      setMessages(prev => [
        ...prev,
        {
          id: `bot-${Date.now()}`,
          sender: "assistant",
          text: "I encountered an issue retrieving verified scheme rules. Please verify your query or check our Browse Schemes tab directly.",
          citations: [],
          isRefusal: true
        }
      ]);
    } finally {
      setIsTyping(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-y-0 right-0 z-50 w-full sm:w-[460px] bg-white shadow-2xl border-l border-slate-200 flex flex-col animate-slideLeft">
      {/* Top Header */}
      <div className="p-4 bg-slate-900 text-white flex items-center justify-between border-b border-slate-800">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center text-white shadow-md">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-bold text-sm">Grounded Scheme AI</h3>
              <span className="text-[10px] bg-emerald-900/80 text-emerald-300 px-2 py-0.5 rounded font-mono">
                RAG Engine
              </span>
            </div>
            <p className="text-[11px] text-slate-400">Strict Source Grounding · SIH26092</p>
          </div>
        </div>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setChatLanguage(chatLanguage === 'en' ? 'hi' : 'en')}
            className="text-xs px-2 py-1 rounded bg-slate-800 text-amber-300 font-semibold hover:bg-slate-700 transition"
          >
            {chatLanguage === 'en' ? 'हिंदी' : 'EN'}
          </button>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Strict Guardrail Header Notice */}
      <div className="bg-slate-100 border-b border-slate-200 px-3.5 py-2 text-[11px] text-slate-600 flex items-center gap-2">
        <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
        <span>Answers are generated only from verified public guidelines. Approval decisions rest with official authorities.</span>
      </div>

      {/* Suggested Quick Prompt Chips */}
      <div className="p-2.5 bg-slate-50 border-b border-slate-200 overflow-x-auto whitespace-nowrap flex gap-1.5">
        {samplePrompts.map((p, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => handleSend(p.text)}
            className="text-xs px-2.5 py-1 rounded-full bg-white border border-slate-300 text-slate-700 hover:border-orange-500 hover:text-orange-600 transition shrink-0"
          >
            {p.label}
          </button>
        ))}
      </div>

      {/* Message History Container */}
      <div className="flex-1 p-4 overflow-y-auto space-y-4 text-xs sm:text-sm">
        {messages.map((m) => (
          <div
            key={m.id}
            className={`flex flex-col ${m.sender === "user" ? "items-end" : "items-start"}`}
          >
            <div
              className={`max-w-[88%] rounded-2xl p-3.5 shadow-xs leading-relaxed ${
                m.sender === "user"
                  ? "bg-orange-600 text-white rounded-br-xs"
                  : m.isRefusal
                  ? "bg-amber-50 border border-amber-200 text-amber-950 rounded-bl-xs"
                  : "bg-slate-100 border border-slate-200 text-slate-800 rounded-bl-xs"
              }`}
            >
              <p className="whitespace-pre-line">{m.text}</p>

              {/* Citations Box (Report Section 8 requirement) */}
              {m.citations && m.citations.length > 0 && (
                <div className="mt-3 pt-2 border-t border-slate-300/60 space-y-1">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 block">
                    Verified Source References:
                  </span>
                  {m.citations.map((c, idx) => (
                    <a
                      key={idx}
                      href={c.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-[11px] text-orange-700 font-semibold hover:underline block"
                    >
                      <span>{c.title}</span>
                      <ExternalLink className="w-3 h-3 text-orange-500" />
                      {c.verifiedDate && <span className="text-slate-400 font-normal">({c.verifiedDate})</span>}
                    </a>
                  ))}
                </div>
              )}
            </div>
            <span className="text-[10px] text-slate-400 mt-1 px-1">
              {m.sender === "user" ? "You" : "Grounded AI Assistant"}
            </span>
          </div>
        ))}

        {isTyping && (
          <div className="flex items-center gap-2 text-xs text-slate-500 p-2">
            <Sparkles className="w-4 h-4 text-orange-600 animate-spin" />
            <span>Consulting verified guidelines knowledge base...</span>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Box Footer */}
      <div className="p-3 bg-white border-t border-slate-200">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
          className="flex items-center gap-2"
        >
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder={chatLanguage === "hi" ? "योजना या पात्रता के बारे में पूछें..." : "Ask about schemes, subsidies, or documents..."}
            className="flex-1 px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500"
          />
          <button
            type="submit"
            disabled={!inputValue.trim()}
            className="p-2.5 rounded-xl bg-orange-600 hover:bg-orange-700 text-white disabled:opacity-40 disabled:cursor-not-allowed transition shadow-md shadow-orange-600/20"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
        <p className="text-[10px] text-slate-400 text-center mt-2">
          Strict Zero-PII Policy: Do not enter Aadhaar or bank account numbers.
        </p>
      </div>
    </div>
  );
}

