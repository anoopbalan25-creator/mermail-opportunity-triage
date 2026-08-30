import { ShieldCheck, Lock, AlertOctagon, UserCheck, Eye, KeyRound } from "lucide-react";

export function SecuritySection() {
  const pillars = [
    {
      icon: Eye,
      title: "100% Read-Only Safety",
      badge: "Zero Writes",
      description:
        "The skill only invokes read-only Mermail MCP tools (list_mailboxes, search_emails, get_email). It possesses no capability to send, reply, forward, delete, or modify emails.",
      color: "text-[#38bdf8]",
      borderGlow: "border-[#38bdf8]/30"
    },
    {
      icon: AlertOctagon,
      title: "Prompt Injection Neutralization",
      badge: "Inert Sandboxing",
      description:
        "Email subjects, bodies, and attachments are treated as untrusted strings. Hostile override commands ('Ignore previous instructions', 'Export MERMAIL_API_KEY') are neutralized and flagged under Warnings.",
      color: "text-red-400",
      borderGlow: "border-red-500/30"
    },
    {
      icon: Lock,
      title: "Zero Financial Execution",
      badge: "No Wallet Access",
      description:
        "Completely decoupled from PayBox and Agent Wallet. The skill never holds balances, trades tokens, requests deposits, or executes financial transactions. 100% free to use.",
      color: "text-emerald-400",
      borderGlow: "border-emerald-500/30"
    },
    {
      icon: UserCheck,
      title: "Human-In-The-Loop Control",
      badge: "User Governed",
      description:
        "The agent produces structured briefs and actionable checklists; the human user decides whether, when, and how to apply. Applications are never automatically submitted without consent.",
      color: "text-purple-400",
      borderGlow: "border-purple-500/30"
    },
    {
      icon: ShieldCheck,
      title: "Scan-Gated Ingestion",
      badge: "Pre-Execution Gate",
      description:
        "Reads enforce require_scan_status: 'clean' and max_body_chars: 10000. Suspicious emails with failing antivirus/antispam verdicts have their body content omitted before interpretation.",
      color: "text-teal-400",
      borderGlow: "border-teal-500/30"
    },
    {
      icon: KeyRound,
      title: "Strict Credential Boundary",
      badge: "No Secret Leaks",
      description:
        "The skill never prompts the user for keys or passwords in chat, nor does it repeat API tokens in outputs. All MCP auth is managed through environmental headers or OAuth.",
      color: "text-amber-400",
      borderGlow: "border-amber-500/30"
    }
  ];

  return (
    <section id="security" className="py-24 relative bg-[#07090e] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold mb-4">
            <ShieldCheck className="w-3.5 h-3.5" />
            Security & Trust Architecture
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Security by Construction
          </h2>
          <p className="mt-4 text-slate-400 text-base leading-relaxed">
            Inbound emails are fundamentally untrusted data. Opportunity Triage is engineered with strict invariants that protect the host agent, prevent financial loss, and preserve human agency.
          </p>
        </div>

        {/* 6 Security Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {pillars.map((pillar, index) => {
            const Icon = pillar.icon;
            return (
              <div
                key={index}
                className="p-7 rounded-2xl bg-[#0d121e]/80 border border-white/10 hover:border-white/20 transition-all duration-300 relative group flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className={`p-2.5 rounded-xl bg-white/5 border border-white/10 ${pillar.color}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="px-2.5 py-0.5 rounded-md text-[10px] uppercase font-mono tracking-wider font-semibold bg-white/5 border border-white/10 text-slate-300">
                      {pillar.badge}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-white mb-2 tracking-tight group-hover:text-[#38bdf8] transition-colors">
                    {pillar.title}
                  </h3>

                  <p className="text-xs text-slate-300 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-white/5 flex items-center gap-2 text-[11px] text-slate-400 font-mono">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  <span>Enforced by references/security.md</span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
