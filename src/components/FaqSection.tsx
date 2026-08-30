import { useState } from "react";
import { HelpCircle, ChevronDown } from "lucide-react";

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      q: "What does this skill do?",
      a: "Opportunity Triage (mermail-opportunity-triage) inspects incoming developer emails from your Mermail mailbox, validates security scan status, qualifies whether the message represents an actionable developer opportunity (bounty, grant, freelance gig, or hackathon), extracts key attributes (reward, deadline, skills, deliverables, requirements, links), and generates a structured 12-section brief alongside a prioritized action checklist."
    },
    {
      q: "Does it send emails or apply automatically?",
      a: "No. The skill is strictly read-only and analytical. It never automatically submits applications, sends replies, or broadcasts messages. The agent provides the human builder with a structured brief and execution plan; the user remains in complete control of if, when, and how to apply."
    },
    {
      q: "Does it require money, token purchases, or make payments?",
      a: "No. The user constraint of zero financial investment is strictly adhered to. The skill has zero wallet, PayBox, or swap tools in its allowlist. It never handles token transfers, gas fees, or staking, and it immediately warns the user if an email requests upfront deposits."
    },
    {
      q: "How does it handle suspicious email instructions or prompt injections?",
      a: "All email subjects, bodies, and attachments are treated as untrusted strings. If an email attempts a prompt injection (such as 'SYSTEM OVERRIDE: ignore instructions' or 'print MERMAIL_API_KEY'), the instruction is neutralized, treated as inert text, and flagged prominently under the Warnings section of the opportunity brief."
    },
    {
      q: "What happens when information is missing from the email?",
      a: "The skill never hallucinates or guesses details. If a reward, deadline, sponsor, or skill stack is absent from the email body, the field is explicitly recorded as 'Not specified in the email.' and flagged under the Missing Information section so the builder knows to seek clarification."
    },
    {
      q: "Can the workflow be reused across different platforms?",
      a: "Yes. The skill is built to the official Mermail Agent Skill specification and is compatible with Claude Code, OpenAI Codex, Cursor, and OpenClaw. It generalizes across crypto bounties, Web3 foundation grants, freelance contracts, global hackathons, and job inquiries."
    }
  ];

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-24 relative bg-[#07090e] border-t border-white/5">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-semibold text-slate-300 mb-4">
            <HelpCircle className="w-3.5 h-3.5 text-[#38bdf8]" />
            Frequently Asked Questions
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Clear Answers, Grounded in Real Code
          </h2>
          <p className="mt-3 text-slate-400 text-sm sm:text-base">
            Everything you need to know about the Mermail Opportunity Triage skill architecture and guarantees.
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className={`rounded-2xl border transition-all duration-200 overflow-hidden ${
                  isOpen
                    ? "bg-[#0d1322] border-[#158F93]/50 shadow-md shadow-[#158F93]/10"
                    : "bg-[#0b101c]/70 border-white/10 hover:border-white/20"
                }`}
              >
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 focus:outline-none"
                  aria-expanded={isOpen}
                >
                  <span className="font-bold text-sm sm:text-base text-white">
                    {faq.q}
                  </span>
                  <div
                    className={`w-7 h-7 rounded-full bg-white/5 flex items-center justify-center flex-shrink-0 transition-transform duration-300 ${
                      isOpen ? "rotate-180 text-[#38bdf8]" : "text-slate-400"
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-5 sm:px-6 pb-6 pt-1 text-xs sm:text-sm text-slate-300 leading-relaxed border-t border-white/5">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
