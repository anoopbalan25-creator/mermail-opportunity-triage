import { Award, Gift, Code, Briefcase, Zap, Flame, CheckCircle } from "lucide-react";

export function SkillsSection() {
  const useCases = [
    {
      icon: Award,
      title: "Crypto & Web3 Bounties",
      example: "Superteam, Gitcoin, Dework, Layer3",
      desc: "Extracts bounty prize pools, judging criteria, submission PR instructions, and repo links.",
      badge: "USDC / Tokens"
    },
    {
      icon: Gift,
      title: "Open Source Grants",
      example: "Ethereum Foundation, Web3 Foundation, Protocol Labs",
      desc: "Structures milestone schedules, eligibility thresholds, grant tiers, and legal requirements.",
      badge: "Non-Dilutive Funding"
    },
    {
      icon: Code,
      title: "Developer Hackathons",
      example: "ETHGlobal, Solana Renaissance, DoraHacks",
      desc: "Identifies track categories, submission cutoffs, demo video requirements, and team sizes.",
      badge: "Competitions"
    },
    {
      icon: Briefcase,
      title: "Freelance & Consulting Gigs",
      example: "Inbound client offers, agency RFP announcements",
      desc: "Isolates client budget, tech stack requirements, expected time commitment, and deliverables.",
      badge: "Client Contracts"
    },
    {
      icon: Zap,
      title: "AI Research & Creator Grants",
      example: "Hugging Face compute grants, AI research fellowships",
      desc: "Extracts compute credit allotments, paper submission deadlines, and evaluation benchmarks.",
      badge: "Compute & Fellowships"
    },
    {
      icon: Flame,
      title: "Developer Job Inquiries",
      example: "Recruiter reach-outs, technical contract roles",
      desc: "Parses compensation ranges, required seniority, tech stack, and interview stages.",
      badge: "Careers"
    }
  ];

  return (
    <section id="skills" className="py-24 relative bg-[#07090e] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#158F93]/15 border border-[#158F93]/35 text-[#38bdf8] text-xs font-semibold mb-4">
            <Zap className="w-3.5 h-3.5" />
            Universal Opportunity Reusability
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Built for Every Opportunity Type
          </h2>
          <p className="mt-4 text-slate-400 text-base leading-relaxed">
            The skill is not hardcoded to a single bounty. It generalizes across any inbound email containing compensation, deadlines, technical requirements, or deliverables.
          </p>
        </div>

        {/* 6 Use Case Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {useCases.map((useCase, idx) => {
            const Icon = useCase.icon;
            return (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-[#0d121e]/70 border border-white/10 hover:border-[#158F93]/40 transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-[#38bdf8]">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-semibold bg-[#158F93]/15 text-[#38bdf8] border border-[#158F93]/30">
                      {useCase.badge}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-white mb-1 tracking-tight">
                    {useCase.title}
                  </h3>
                  <div className="text-[11px] font-mono text-slate-400 mb-3">
                    e.g. {useCase.example}
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {useCase.desc}
                  </p>
                </div>

                <div className="mt-5 pt-3 border-t border-white/5 flex items-center gap-1.5 text-[11px] text-emerald-400 font-medium">
                  <CheckCircle className="w-3.5 h-3.5" />
                  <span>Standardized Output Guaranteed</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Reusability Callout Banner */}
        <div className="rounded-2xl p-6 sm:p-8 bg-gradient-to-r from-[#158F93]/15 via-[#0284c7]/15 to-purple-600/10 border border-[#158F93]/30 text-center max-w-3xl mx-auto space-y-4">
          <h3 className="text-xl font-bold text-white">
            Available in the Official Mermail Skill Catalog
          </h3>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Registered under <code className="text-[#38bdf8] px-1 py-0.5 bg-black/40 rounded">infrastructureSkills</code> in Mermail's official repository. Works out-of-the-box across Claude Code, OpenAI Codex, Cursor, and OpenClaw.
          </p>
          <div className="pt-2 flex justify-center">
            <a
              href="https://github.com/Nudgen-Marketing/mermail-skills"
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 rounded-xl text-xs font-bold text-white bg-[#158F93] hover:bg-[#179fa4] transition-colors shadow-lg shadow-[#158F93]/30"
            >
              Inspect Source on GitHub
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
