import React, { useState } from "react";
import { Mail, ShieldCheck, Cpu, Database, FileText, CheckSquare, ArrowRight, Lock, Eye } from "lucide-react";

export function WorkflowSection() {
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    {
      id: "email",
      stepNumber: "01",
      name: "EMAIL RECEIVED",
      short: "Inbound Message",
      icon: Mail,
      tool: "list_mailboxes",
      color: "text-[#38bdf8]",
      bgGlow: "from-[#38bdf8]/20",
      description: "Resolves the active agent mailbox via Mermail's native workspace discovery.",
      details: "Calls list_mailboxes to identify the recipient mailbox public_id. Verifies the mailbox status is active and capable of receiving messages before any email processing starts."
    },
    {
      id: "scan",
      stepNumber: "02",
      name: "SCAN GATED",
      short: "Security Filter",
      icon: ShieldCheck,
      tool: "get_email",
      color: "text-emerald-400",
      bgGlow: "from-emerald-400/20",
      description: "Enforces strict scan gating to prevent dangerous attachments or malware intake.",
      details: "Executes get_email with require_scan_status: 'clean' and agent_safe_content: true. Messages flagged by Mermail's server-side security scanners have body content omitted and are quarantined."
    },
    {
      id: "analyze",
      stepNumber: "03",
      name: "ANALYZE INTENT",
      short: "Qualification",
      icon: Cpu,
      tool: "search_emails",
      color: "text-indigo-400",
      bgGlow: "from-indigo-400/20",
      description: "Classifies whether the message represents an actionable developer opportunity.",
      details: "Checks for developer bounty, grant, hackathon, freelance, or RFP indicators. Non-opportunity emails (like invoices or generic newsletters) are politely dismissed without creating clutter."
    },
    {
      id: "extract",
      stepNumber: "04",
      name: "EXTRACT ATTRIBUTES",
      short: "Sandboxed Parser",
      icon: Database,
      tool: "Internal Parser",
      color: "text-amber-400",
      bgGlow: "from-amber-400/20",
      description: "Extracts reward, deadline, skills, deliverables, and verbatim URLs.",
      details: "Parses only facts explicitly stated in the email body. Any missing attributes are strictly populated with 'Not specified in the email.' Never invents data or fabricates URLs."
    },
    {
      id: "structure",
      stepNumber: "05",
      name: "STRUCTURE BRIEF",
      short: "Standard Layout",
      icon: FileText,
      tool: "Standard Schema",
      color: "text-cyan-400",
      bgGlow: "from-cyan-400/20",
      description: "Formats findings into the canonical 12-section Opportunity Brief.",
      details: "Organizes extracted information into structured markdown: Opportunity, Sponsor, Reward, Deadline, Skills, Deliverables, Requirements, Links, Warnings, Checklist, Missing Info, and Recommendation."
    },
    {
      id: "checklist",
      stepNumber: "06",
      name: "ACTION CHECKLIST",
      short: "Human-In-The-Loop",
      icon: CheckSquare,
      tool: "Action Plan",
      color: "text-purple-400",
      bgGlow: "from-purple-400/20",
      description: "Generates prioritized, numbered steps for the human user to execute.",
      details: "Produces sequential steps from workspace setup to final manual submission. Leaves the human user in full control—never auto-submits, auto-pays, or auto-sends."
    }
  ];

  return (
    <section id="workflow" className="py-24 relative bg-[#07090e] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-semibold text-slate-300 mb-4">
            <Eye className="w-3.5 h-3.5 text-[#38bdf8]" />
            Deterministic Agent Pipeline
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            How the Triage Skill Operates
          </h2>
          <p className="mt-4 text-slate-400 text-base leading-relaxed">
            From raw email ingestion to an actionable checklist, every stage enforces strict security boundaries, native Mermail MCP contracts, and human-in-the-loop oversight.
          </p>
        </div>

        {/* 6-Stage Interactive Grid / Pipeline */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {steps.map((step, index) => {
            const Icon = step.icon;
            const isSelected = activeStep === index;

            return (
              <div
                key={step.id}
                onClick={() => setActiveStep(index)}
                className={`cursor-pointer rounded-2xl p-6 transition-all duration-300 relative border ${
                  isSelected
                    ? "bg-[#0d1424] border-[#158F93] shadow-lg shadow-[#158F93]/20 -translate-y-1"
                    : "bg-[#0d111a]/70 hover:bg-[#0d111a] border-white/10 hover:border-white/20"
                }`}
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="font-mono text-xs font-bold text-slate-400 tracking-wider">
                    {step.stepNumber}
                  </span>
                  <div className={`p-2 rounded-xl bg-white/5 border border-white/10 ${step.color}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                </div>

                <div className="font-bold text-base text-white mb-1 tracking-tight">
                  {step.name}
                </div>
                <div className="text-xs font-mono text-[#38bdf8] mb-3">
                  MCP Tool: {step.tool}
                </div>
                <p className="text-xs text-slate-300 leading-relaxed mb-4">
                  {step.description}
                </p>

                <div className="pt-3 border-t border-white/5 flex items-center justify-between text-xs">
                  <span className="text-slate-400">{step.short}</span>
                  <span className="text-[#38bdf8] font-medium flex items-center gap-1">
                    Details <ArrowRight className="w-3 h-3" />
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Deep Dive Detail Card */}
        <div className="rounded-2xl p-6 sm:p-8 bg-gradient-to-r from-[#0d131f] to-[#0d1627] border border-[#158F93]/30 shadow-xl">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-6 border-b border-white/10">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-2xl bg-[#158F93]/20 border border-[#158F93]/40 text-[#38bdf8]">
                {React.createElement(steps[activeStep].icon, { className: "w-6 h-6" })}
              </div>
              <div>
                <div className="text-xs font-mono text-[#38bdf8] uppercase tracking-wider">
                  Stage {steps[activeStep].stepNumber} Specification
                </div>
                <div className="text-xl font-bold text-white">
                  {steps[activeStep].name}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 bg-[#07090e] px-3.5 py-1.5 rounded-lg border border-white/10 text-xs font-mono text-slate-300">
              <Lock className="w-3.5 h-3.5 text-emerald-400" />
              <span>Safety Contract: Read-Only Gating</span>
            </div>
          </div>

          <div className="pt-6 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            <div className="md:col-span-8 text-sm text-slate-300 leading-relaxed">
              {steps[activeStep].details}
            </div>
            <div className="md:col-span-4 bg-[#07090e]/80 p-4 rounded-xl border border-white/10 font-mono text-xs text-slate-300 space-y-1.5">
              <div className="text-slate-400 text-[10px] uppercase tracking-wider">Associated MCP Call:</div>
              <div className="text-[#38bdf8] font-bold">{steps[activeStep].tool}</div>
              <div className="text-slate-400 text-[11px]">Native JSON parameters</div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
