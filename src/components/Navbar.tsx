import { useState, useEffect } from "react";
import { ShieldCheck, Terminal, Menu, X, ExternalLink, ArrowRight } from "lucide-react";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#07090e]/85 backdrop-blur-md border-b border-white/10 shadow-lg shadow-black/40 py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo */}
        <a href="#" className="flex items-center gap-3 group focus:outline-none focus:ring-2 focus:ring-[#158F93] rounded-lg p-1">
          <div className="relative flex-shrink-0">
            <img
              src="/MERMAIL-OPPORTUNITY-TRIAGE.png"
              alt="Mermail Opportunity Triage"
              className="h-11 sm:h-12 w-auto object-contain drop-shadow-[0_0_14px_rgba(21,143,147,0.5)] group-hover:scale-105 transition-transform duration-300"
            />
          </div>
          <div className="flex flex-col text-left">
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-lg sm:text-xl tracking-tight text-white group-hover:text-[#38bdf8] transition-colors leading-tight">
                Mermail
              </span>
              <span className="px-2 py-0.5 text-[10px] uppercase tracking-wider font-semibold bg-[#158F93]/20 text-[#38bdf8] border border-[#158F93]/40 rounded-full">
                MERMAIL SKILL
              </span>
            </div>
            <span className="text-[11px] sm:text-xs font-semibold tracking-wider text-[#38bdf8] uppercase font-mono leading-tight">
              OPPORTUNITY TRIAGE
            </span>
          </div>
        </a>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center gap-7">
          <a
            href="#workflow"
            className="text-sm font-medium text-slate-300 hover:text-white transition-colors"
          >
            How It Works
          </a>
          <a
            href="#demo"
            className="text-sm font-medium text-slate-300 hover:text-white transition-colors"
          >
            Live Demo
          </a>
          <a
            href="#security"
            className="text-sm font-medium text-slate-300 hover:text-white transition-colors flex items-center gap-1"
          >
            <ShieldCheck className="w-4 h-4 text-[#38bdf8]" />
            Security
          </a>
          <a
            href="#architecture"
            className="text-sm font-medium text-slate-300 hover:text-white transition-colors flex items-center gap-1"
          >
            <Terminal className="w-4 h-4 text-purple-400" />
            Architecture
          </a>
          <a
            href="#faq"
            className="text-sm font-medium text-slate-300 hover:text-white transition-colors"
          >
            FAQ
          </a>
        </nav>

        {/* Desktop Actions */}
        <div className="hidden md:flex items-center gap-4">
          <a
            href="https://github.com/Nudgen-Marketing/mermail-skills"
            target="_blank"
            rel="noopener noreferrer"
            className="px-3.5 py-2 rounded-lg text-xs font-semibold text-slate-300 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 transition-all flex items-center gap-1.5"
          >
            GitHub Repo
            <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
          </a>

          <a
            href="#demo"
            className="px-4 py-2 rounded-lg text-xs font-semibold text-white bg-gradient-to-r from-[#158F93] to-[#0284c7] hover:from-[#179fa4] hover:to-[#0369a1] shadow-md shadow-[#158F93]/30 transition-all flex items-center gap-1.5 group"
          >
            Try Demo
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
          </a>
        </div>

        {/* Mobile Menu Button */}
        <div className="flex md:hidden items-center">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 focus:outline-none"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden px-4 pt-3 pb-6 bg-[#0d111a] border-b border-white/10 space-y-3">
          <div className="flex items-center gap-3 pb-3 border-b border-white/10">
            <img
              src="/MERMAIL-OPPORTUNITY-TRIAGE.png"
              alt="Mermail Opportunity Triage"
              className="h-10 w-auto object-contain"
            />
            <div className="flex flex-col text-left">
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-base text-white">Mermail</span>
                <span className="px-2 py-0.5 text-[9px] uppercase tracking-wider font-semibold bg-[#158F93]/20 text-[#38bdf8] border border-[#158F93]/40 rounded-full">
                  MERMAIL SKILL
                </span>
              </div>
              <span className="text-[10px] font-semibold text-[#38bdf8] uppercase font-mono tracking-wider">
                OPPORTUNITY TRIAGE
              </span>
            </div>
          </div>
          <a
            href="#workflow"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-sm font-medium text-slate-200 hover:text-[#38bdf8]"
          >
            How It Works
          </a>
          <a
            href="#demo"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-sm font-medium text-slate-200 hover:text-[#38bdf8]"
          >
            Live Demo
          </a>
          <a
            href="#security"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-sm font-medium text-slate-200 hover:text-[#38bdf8]"
          >
            Security & Safety
          </a>
          <a
            href="#architecture"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-sm font-medium text-slate-200 hover:text-[#38bdf8]"
          >
            MCP Architecture
          </a>
          <a
            href="#faq"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-sm font-medium text-slate-200 hover:text-[#38bdf8]"
          >
            FAQ
          </a>
          <div className="pt-3 border-t border-white/10 flex flex-col gap-2">
            <a
              href="https://github.com/Nudgen-Marketing/mermail-skills"
              target="_blank"
              rel="noopener noreferrer"
              className="py-2.5 px-4 text-center rounded-lg text-xs font-semibold bg-white/5 border border-white/10 text-white"
            >
              View GitHub Repo
            </a>
            <a
              href="#demo"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2.5 px-4 text-center rounded-lg text-xs font-semibold bg-[#158F93] text-white"
            >
              Launch Interactive Demo
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
