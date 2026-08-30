import { ArrowDown, Network } from "lucide-react";

export function ArchitectureSection() {
  const layers = [
    {
      title: "1. Mermail Inbox & Server",
      type: "Origin Layer",
      desc: "Inbound opportunity email arrives at the agent's dedicated Mermail address. Server-side security scanners classify scan_status (clean, quarantined, or held).",
      tag: "Identity & Storage",
      badge: "app.mermail"
    },
    {
      title: "2. Model Context Protocol (MCP)",
      type: "Protocol Layer",
      desc: "Hosted streamable HTTP endpoint (https://console.mermail.app/mcp). Exposes standardized tools with native JSON parameter schemas and rate-limit guardrails.",
      tag: "Streamable HTTP",
      badge: "RFC Protocol"
    },
    {
      title: "3. Host AI Agent Environment",
      type: "Runtime Layer",
      desc: "Claude Code, OpenAI Codex, Cursor, or OpenClaw client. Injects the Mermail MCP connection and invokes the Opportunity Triage skill when opportunity mail arrives.",
      tag: "Agent Client",
      badge: "OpenClaw / Codex"
    },
    {
      title: "4. Mermail Opportunity Triage Skill",
      type: "Intelligence Layer",
      desc: "The submitted agent skill (mermail-opportunity-triage). Enforces sandboxing, executes bounded reads, extracts structured data, and catches prompt injections.",
      tag: "Reusable Skill",
      badge: "skills/mermail-opportunity-triage"
    },
    {
      title: "5. Structured Action Brief & Checklist",
      type: "Deliverable Layer",
      desc: "Standardized 12-section brief and prioritized action checklist delivered cleanly into the user's conversation. Zero automated side-effects.",
      tag: "Final Output",
      badge: "Human In Control"
    }
  ];

  return (
    <section id="architecture" className="py-24 relative bg-[#07090e] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-400 text-xs font-semibold mb-4">
            <Network className="w-3.5 h-3.5" />
            System Topology
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            End-to-End Architecture
          </h2>
          <p className="mt-4 text-slate-400 text-base leading-relaxed">
            How Mermail's native infrastructure, Model Context Protocol, and the Opportunity Triage skill coordinate seamlessly to process untrusted emails safely.
          </p>
        </div>

        {/* 5-Layer Stack Visualization */}
        <div className="max-w-4xl mx-auto space-y-4">
          {layers.map((layer, idx) => (
            <div key={idx} className="relative group">
              <div className="p-6 rounded-2xl bg-gradient-to-r from-[#0c111c] via-[#0e1424] to-[#0c111c] border border-white/10 hover:border-[#158F93]/50 shadow-lg hover:shadow-xl hover:shadow-[#158F93]/10 transition-all duration-300 transform hover:-translate-y-1">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-2">
                  <div className="flex items-center gap-3">
                    <span className="w-7 h-7 rounded-lg bg-[#158F93]/20 border border-[#158F93]/40 text-[#38bdf8] font-mono text-xs font-bold flex items-center justify-center">
                      0{idx + 1}
                    </span>
                    <h3 className="text-base font-bold text-white tracking-tight">
                      {layer.title}
                    </h3>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-semibold bg-white/5 border border-white/10 text-slate-300">
                      {layer.type}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-semibold bg-[#158F93]/15 border border-[#158F93]/30 text-[#38bdf8]">
                      {layer.badge}
                    </span>
                  </div>
                </div>

                <p className="text-xs text-slate-300 leading-relaxed sm:pl-10">
                  {layer.desc}
                </p>
              </div>

              {/* Connector Arrow */}
              {idx < layers.length - 1 && (
                <div className="flex justify-center my-1.5">
                  <div className="w-6 h-6 rounded-full bg-[#07090e] border border-white/10 flex items-center justify-center text-slate-400 group-hover:text-[#38bdf8] transition-colors">
                    <ArrowDown className="w-3.5 h-3.5" />
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
