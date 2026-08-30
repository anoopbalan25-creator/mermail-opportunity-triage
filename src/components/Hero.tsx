import { useState } from "react";
import {
  ArrowRight,
  Copy,
  Check,
  Terminal,
  Mail,
  Cpu,
  FileText,
  CheckSquare,
  ExternalLink
} from "lucide-react";
import { Hero3D } from "./Hero3D";

export function Hero() {
  const [copied, setCopied] = useState(false);
  const installCmd = "npx skills add Nudgen-Marketing/mermail-skills --skill mermail-opportunity-triage";

  const handleCopy = () => {
    navigator.clipboard.writeText(installCmd);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="relative pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden">
      {/* Subtle Background Radial Glow (Restrained, not neon) */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[350px] bg-[#158F93]/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        
        {/* Entrance Container */}
        <div className="animate-fade-slide-up space-y-6">
          
          {/* Top Pill Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-slate-300 text-xs font-medium tracking-tight">
            <span className="w-2 h-2 rounded-full bg-emerald-400" />
            <span>Mermail Agent Skill</span>
            <span className="text-slate-500">•</span>
            <span className="text-[#38bdf8]">Superteam $500 Bounty</span>
          </div>

          {/* Centered Main Headline */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.12] max-w-3xl mx-auto">
            Give Your AI <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-100 to-[#38bdf8]">an Inbox.</span>
          </h1>

          {/* Centered Subheadline */}
          <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto font-normal leading-relaxed">
            Turn incoming bounty, grant, freelance, and hackathon emails into structured, actionable briefs with Mermail's native MCP skill.
          </p>

          {/* Action CTAs */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <a
              href="#demo"
              className="px-6 py-2.5 rounded-xl text-xs font-semibold text-white bg-[#158F93] hover:bg-[#18a4a8] shadow-md shadow-[#158F93]/20 transition-all flex items-center gap-2 group"
            >
              <span>View Live Demo</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </a>

            <a
              href="#workflow"
              className="px-5 py-2.5 rounded-xl text-xs font-semibold text-slate-300 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 transition-all"
            >
              How It Works
            </a>

            <a
              href="https://github.com/Nudgen-Marketing/mermail-skills"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-400 hover:text-white transition-colors flex items-center gap-1.5"
            >
              <span>GitHub</span>
              <ExternalLink className="w-3 h-3 text-slate-500" />
            </a>
          </div>

          {/* Minimalist Command-Line Installer */}
          <div className="pt-2 max-w-xl mx-auto">
            <div className="flex items-center justify-between gap-3 bg-[#0b101c] border border-white/10 rounded-xl px-3.5 py-2 shadow-inner group hover:border-[#158F93]/40 transition-colors">
              <div className="flex items-center gap-2 overflow-hidden text-left">
                <Terminal className="w-3.5 h-3.5 text-[#38bdf8] flex-shrink-0" />
                <code className="text-xs text-slate-300 font-mono overflow-x-auto whitespace-nowrap scrollbar-none">
                  {installCmd}
                </code>
              </div>
              <button
                onClick={handleCopy}
                className="p-1.5 rounded-md hover:bg-white/10 text-slate-400 hover:text-white transition-colors flex-shrink-0"
                title="Copy install command"
                aria-label="Copy install command"
              >
                {copied ? (
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
              </button>
            </div>
          </div>

        </div>

        {/* Calm, Developer-Grade 3D Viewport Window */}
        <div className="mt-10 max-w-3xl mx-auto">
          <div className="rounded-2xl bg-[#090d16] border border-white/10 shadow-2xl overflow-hidden">
            
            {/* Window Chrome Header Bar */}
            <div className="px-4 py-2.5 bg-[#060910] border-b border-white/5 flex items-center justify-between text-xs text-slate-400 font-mono">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-slate-700" />
                <span className="w-2.5 h-2.5 rounded-full bg-slate-700" />
                <span className="w-2.5 h-2.5 rounded-full bg-slate-700" />
              </div>
              <div className="text-[11px] text-slate-500 font-mono">
                mermail://inbox/opportunity-triage
              </div>
              <div className="flex items-center gap-1.5 text-[11px] text-emerald-400">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span>MCP Connected</span>
              </div>
            </div>

            {/* 3D Scene Viewport */}
            <div className="h-[340px] sm:h-[400px] w-full relative bg-gradient-to-b from-[#080c14] to-[#0b101d]">
              <Hero3D />

              {/* Minimal caption badge inside window */}
              <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-[11px] font-mono text-slate-400 pointer-events-none">
                <span>Mailbox Object · Real Opportunity Parser</span>
                <span className="text-slate-500 hidden sm:inline">Interactive 3D Preview</span>
              </div>
            </div>
          </div>
        </div>

        {/* Small Visual Flow Underneath: Email → Analyze → Opportunity → Action */}
        <div className="mt-8 pt-6 border-t border-white/10 max-w-2xl mx-auto">
          <div className="text-[10px] font-mono text-slate-400 uppercase tracking-widest mb-3">
            Deterministic Skill Execution Pipeline
          </div>
          <div className="grid grid-cols-4 gap-2 sm:gap-3 text-left">
            
            <div className="p-2.5 rounded-xl bg-white/[0.03] border border-white/10 hover:border-[#158F93]/40 transition-colors">
              <div className="flex items-center justify-between mb-1">
                <span className="text-[10px] font-mono text-slate-400 font-semibold">01</span>
                <Mail className="w-3.5 h-3.5 text-[#38bdf8]" />
              </div>
              <div className="text-xs font-bold text-white tracking-tight">Email</div>
              <div className="text-[10px] text-slate-400 font-mono mt-0.5 truncate">Inbound scan</div>
            </div>

            <div className="p-2.5 rounded-xl bg-white/[0.03] border border-white/10 hover:border-[#158F93]/40 transition-colors">
              <div className="flex items-center justify-between mb-1">
                <span className="text-[10px] font-mono text-slate-400 font-semibold">02</span>
                <Cpu className="w-3.5 h-3.5 text-amber-400" />
              </div>
              <div className="text-xs font-bold text-white tracking-tight">Analyze</div>
              <div className="text-[10px] text-slate-400 font-mono mt-0.5 truncate">Intent & security</div>
            </div>

            <div className="p-2.5 rounded-xl bg-white/[0.03] border border-white/10 hover:border-[#158F93]/40 transition-colors">
              <div className="flex items-center justify-between mb-1">
                <span className="text-[10px] font-mono text-slate-400 font-semibold">03</span>
                <FileText className="w-3.5 h-3.5 text-teal-400" />
              </div>
              <div className="text-xs font-bold text-white tracking-tight">Opportunity</div>
              <div className="text-[10px] text-slate-400 font-mono mt-0.5 truncate">12-section brief</div>
            </div>

            <div className="p-2.5 rounded-xl bg-white/[0.03] border border-white/10 hover:border-[#158F93]/40 transition-colors">
              <div className="flex items-center justify-between mb-1">
                <span className="text-[10px] font-mono text-slate-400 font-semibold">04</span>
                <CheckSquare className="w-3.5 h-3.5 text-emerald-400" />
              </div>
              <div className="text-xs font-bold text-white tracking-tight">Action</div>
              <div className="text-[10px] text-slate-400 font-mono mt-0.5 truncate">User checklist</div>
            </div>

          </div>
        </div>

        {/* Minimal Guarantees Strip */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-xs text-slate-400 font-medium">
          <div className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            <span>100% Read-Only Safety</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            <span>Zero Wallet/Trading Access</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            <span>Scan-Gated Intake</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            <span>Human-In-The-Loop</span>
          </div>
        </div>

      </div>
    </section>
  );
}
