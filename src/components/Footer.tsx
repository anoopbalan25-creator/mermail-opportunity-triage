import { ExternalLink, ArrowUp, Terminal } from "lucide-react";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-[#05070a] border-t border-white/10 text-slate-400 text-xs py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10 pb-12 border-b border-white/5">
          
          {/* Brand Col */}
          <div className="lg:col-span-4 space-y-4">
            <a href="#" className="inline-flex items-center gap-3 group focus:outline-none focus:ring-2 focus:ring-[#158F93] rounded-lg p-1">
              <img
                src="/MERMAIL-OPPORTUNITY-TRIAGE.png"
                alt="Mermail Opportunity Triage"
                className="h-11 sm:h-12 w-auto object-contain drop-shadow-[0_0_14px_rgba(21,143,147,0.5)] group-hover:scale-105 transition-transform duration-300"
              />
              <div className="flex flex-col text-left">
                <div className="flex items-center gap-2">
                  <span className="font-extrabold text-lg sm:text-xl tracking-tight text-white group-hover:text-[#38bdf8] transition-colors leading-tight">
                    Mermail
                  </span>
                  <span className="px-2 py-0.5 text-[9px] uppercase tracking-wider font-semibold bg-[#158F93]/20 text-[#38bdf8] border border-[#158F93]/40 rounded-full">
                    MERMAIL SKILL
                  </span>
                </div>
                <span className="text-[11px] font-semibold tracking-wider text-[#38bdf8] uppercase font-mono leading-tight">
                  OPPORTUNITY TRIAGE
                </span>
              </div>
            </a>

            <p className="text-slate-400 text-xs leading-relaxed max-w-sm">
              An official Mermail Agent Skill that transforms untrusted incoming opportunity, bounty, grant, and hackathon emails into structured briefs and actionable checklists.
            </p>

            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-white/5 border border-white/10 font-mono text-[11px] text-[#38bdf8]">
              <Terminal className="w-3.5 h-3.5" />
              <span>mermail-opportunity-triage@1.5.5</span>
            </div>
          </div>

          {/* Quick Links: Ecosystem & Docs */}
          <div className="lg:col-span-3 space-y-3">
            <div className="font-bold text-white uppercase font-mono text-[11px] tracking-wider">
              Ecosystem & Docs
            </div>
            <ul className="space-y-2">
              <li>
                <a
                  href="https://docs.mermail.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors flex items-center gap-1 group"
                >
                  <span>Mermail Documentation</span>
                  <ExternalLink className="w-3 h-3 text-slate-500 group-hover:text-slate-300" />
                </a>
              </li>
              <li>
                <a
                  href="https://console.mermail.app/mcp"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors flex items-center gap-1 group"
                >
                  <span>Hosted MCP Server</span>
                  <ExternalLink className="w-3 h-3 text-slate-500 group-hover:text-slate-300" />
                </a>
              </li>
              <li>
                <a
                  href="https://superteam.fun/earn/listing/build-and-demo-a-mermail-agent-skill"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors flex items-center gap-1 group text-emerald-400/90 hover:text-emerald-300"
                >
                  <span>Superteam $500 Bounty</span>
                  <ExternalLink className="w-3 h-3 text-emerald-500/70" />
                </a>
              </li>
              <li>
                <a
                  href="https://modelcontextprotocol.io"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors flex items-center gap-1 group"
                >
                  <span>Model Context Protocol (MCP)</span>
                  <ExternalLink className="w-3 h-3 text-slate-500 group-hover:text-slate-300" />
                </a>
              </li>
            </ul>
          </div>

          {/* Follow Us Column (Real & Verified URLs) */}
          <div className="lg:col-span-2 space-y-3">
            <div className="font-bold text-white uppercase font-mono text-[11px] tracking-wider">
              Follow Us
            </div>
            <ul className="space-y-2.5">
              <li>
                <a
                  href="https://t.me/mermailapp"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors flex items-center gap-2 group"
                >
                  <svg className="w-3.5 h-3.5 fill-[#38bdf8] group-hover:scale-110 transition-transform" viewBox="0 0 24 24">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69a.2.2 0 00-.05-.18c-.06-.05-.14-.03-.21-.02-.09.02-1.49.95-4.22 2.79-.4.27-.76.41-1.08.4-.36-.01-1.04-.2-1.55-.37-.63-.2-1.12-.31-1.08-.66.02-.18.27-.36.75-.55 2.92-1.27 4.86-2.11 5.83-2.51 2.78-1.16 3.35-1.36 3.73-1.36.08 0 .27.02.39.12.1.08.13.19.14.27-.01.06.01.24 0 .38z" />
                  </svg>
                  <span>Telegram</span>
                </a>
              </li>
              <li>
                <a
                  href="https://x.com/mermail_app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors flex items-center gap-2 group"
                >
                  <svg className="w-3.5 h-3.5 fill-current group-hover:scale-110 transition-transform" viewBox="0 0 24 24">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                  <span>X (Twitter)</span>
                </a>
              </li>
              <li>
                <a
                  href="https://instagram.com/mermailapp"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors flex items-center gap-2 group"
                >
                  <svg className="w-3.5 h-3.5 fill-[#f43f5e] group-hover:scale-110 transition-transform" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                  </svg>
                  <span>Instagram</span>
                </a>
              </li>
              <li>
                <a
                  href="https://facebook.com/mermailapp"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors flex items-center gap-2 group"
                >
                  <svg className="w-3.5 h-3.5 fill-[#1877f2] group-hover:scale-110 transition-transform" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                  </svg>
                  <span>Facebook</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Open Source & Community */}
          <div className="lg:col-span-3 space-y-3">
            <div className="font-bold text-white uppercase font-mono text-[11px] tracking-wider">
              Open Source & Community
            </div>
            <ul className="space-y-2">
              <li>
                <a
                  href="https://github.com/Nudgen-Marketing/mermail-skills"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors flex items-center gap-2 group"
                >
                  <svg className="w-3.5 h-3.5 fill-current group-hover:scale-110 transition-transform" viewBox="0 0 24 24">
                    <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                  </svg>
                  <span>GitHub: mermail-skills</span>
                </a>
              </li>
              <li>
                <a
                  href="https://discord.gg/mermail"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors flex items-center gap-2 group"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  <span>Discord Community</span>
                </a>
              </li>
              <li>
                <a
                  href="https://mermail.app/marketplace"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors flex items-center gap-1 group"
                >
                  <span>Agent Marketplace</span>
                  <ExternalLink className="w-3 h-3 text-slate-500 group-hover:text-slate-300" />
                </a>
              </li>
              <li>
                <a
                  href="https://mermail.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors flex items-center gap-1 group"
                >
                  <span>Mermail Platform</span>
                  <ExternalLink className="w-3 h-3 text-slate-500 group-hover:text-slate-300" />
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-400">
          <div>
            Built with precision for the Mermail Agent Skill Bounty ($500 USDC). MIT Licensed.
          </div>

          <div className="flex items-center gap-4">
            <span className="text-slate-400">Built for AI Agents • 100% Read-Only Safety</span>
            <button
              onClick={scrollToTop}
              className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white transition-colors flex items-center gap-1"
              title="Scroll to top"
            >
              <ArrowUp className="w-3.5 h-3.5" />
              <span>Top</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
