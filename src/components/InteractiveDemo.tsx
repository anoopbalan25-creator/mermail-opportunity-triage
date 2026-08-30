import { useState } from "react";
import {
  Sparkles,
  Play,
  Copy,
  Check,
  RefreshCw,
  AlertTriangle,
  ExternalLink,
  FileText,
  Clock,
  Award,
  Layers
} from "lucide-react";
import confetti from "canvas-confetti";
import { EMAIL_PRESETS, runOpportunityTriage, type TriageResult } from "../lib/triageEngine";

export function InteractiveDemo() {
  const [selectedPresetId, setSelectedPresetId] = useState<string>("bounty-standard");
  const [subject, setSubject] = useState<string>(EMAIL_PRESETS[0].subject);
  const [from, setFrom] = useState<string>(EMAIL_PRESETS[0].from);
  const [body, setBody] = useState<string>(EMAIL_PRESETS[0].body);

  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [progressStep, setProgressStep] = useState<string>("");
  const [result, setResult] = useState<TriageResult | null>(null);
  const [activeTab, setActiveTab] = useState<"card" | "markdown" | "checklist" | "logs">("card");
  const [copied, setCopied] = useState<boolean>(false);

  const handleSelectPreset = (presetId: string) => {
    setSelectedPresetId(presetId);
    const preset = EMAIL_PRESETS.find((p) => p.id === presetId);
    if (preset) {
      setSubject(preset.subject);
      setFrom(preset.from);
      setBody(preset.body);
      setResult(null);
    }
  };

  const handleRunTriage = () => {
    setIsRunning(true);
    setResult(null);
    setProgressStep("Connecting to Mermail MCP endpoint...");

    const steps = [
      "Resolving user mailbox with list_mailboxes...",
      "Gating email intake with require_scan_status: clean...",
      "Parsing developer opportunity keywords & intent...",
      "Inspecting text for prompt injections & financial traps...",
      "Extracting reward, deadline, skills, and deliverables...",
      "Synthesizing 12-section Opportunity Brief & Action Checklist..."
    ];

    steps.forEach((stepText, index) => {
      setTimeout(() => {
        setProgressStep(stepText);
      }, (index + 1) * 220);
    });

    setTimeout(() => {
      const triageRes = runOpportunityTriage(subject, body, from);
      setResult(triageRes);
      setIsRunning(false);
      setProgressStep("");

      if (triageRes.status === "success" && !triageRes.warnings.some((w) => w.includes("PROMPT INJECTION"))) {
        confetti({
          particleCount: 50,
          spread: 60,
          origin: { y: 0.8 },
          colors: ["#158F93", "#38bdf8", "#8b5cf6"]
        });
      }
    }, 1500);
  };

  const handleCopyMarkdown = () => {
    if (result) {
      navigator.clipboard.writeText(result.rawMarkdown);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <section id="demo" className="py-24 relative bg-[#07090e] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#158F93]/15 border border-[#158F93]/35 text-[#38bdf8] text-xs font-semibold mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            Interactive Agent Command Center
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Test the Triage Engine Live
          </h2>
          <p className="mt-3 text-slate-400 text-base leading-relaxed">
            Select an opportunity email preset or paste custom email text. Observe the agent safely process untrusted email, extract factual attributes, and formulate a structured brief.
          </p>
          <div className="mt-3 inline-block px-3 py-1 rounded-md bg-amber-500/10 border border-amber-500/30 text-[11px] font-mono text-amber-300">
            DEMO DATA & RUNTIME SIMULATOR • Powered by Mermail Opportunity Triage logic
          </div>
        </div>

        {/* Preset Selector Buttons */}
        <div className="mb-8">
          <div className="text-xs font-mono text-slate-400 uppercase tracking-wider mb-3">
            Choose an Email Scenario to Test:
          </div>
          <div className="flex flex-wrap gap-2.5">
            {EMAIL_PRESETS.map((preset) => (
              <button
                key={preset.id}
                onClick={() => handleSelectPreset(preset.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-medium transition-all flex items-center gap-2 ${
                  selectedPresetId === preset.id
                    ? "bg-[#158F93] text-white shadow-md shadow-[#158F93]/30 border border-white/20"
                    : "bg-[#0d1322] text-slate-300 hover:text-white hover:bg-[#131b2e] border border-white/10"
                }`}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-current" />
                <span>{preset.title}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Main 2-Column Split: Input Email vs Agent Output */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Email Viewer / Editor */}
          <div className="lg:col-span-5 rounded-2xl bg-[#0b101c] border border-white/10 p-5 shadow-xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <div className="flex items-center gap-2 text-xs font-bold text-white uppercase tracking-wider">
                <FileText className="w-4 h-4 text-[#38bdf8]" />
                Inbound Email (Untrusted Input)
              </div>
              <span className="text-[11px] font-mono text-slate-400">Mermail Inbox</span>
            </div>

            {/* From & Subject Inputs */}
            <div className="space-y-2.5 text-xs">
              <div>
                <label className="block text-slate-400 font-mono mb-1 text-[11px]">From:</label>
                <input
                  type="text"
                  value={from}
                  onChange={(e) => setFrom(e.target.value)}
                  className="w-full bg-[#070a12] border border-white/10 rounded-lg px-3 py-2 text-slate-200 font-mono text-xs focus:outline-none focus:border-[#158F93]"
                />
              </div>

              <div>
                <label className="block text-slate-400 font-mono mb-1 text-[11px]">Subject:</label>
                <input
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full bg-[#070a12] border border-white/10 rounded-lg px-3 py-2 text-slate-200 font-mono text-xs focus:outline-none focus:border-[#158F93]"
                />
              </div>

              <div>
                <label className="block text-slate-400 font-mono mb-1 text-[11px]">Email Body:</label>
                <textarea
                  rows={11}
                  value={body}
                  onChange={(e) => setBody(e.target.value)}
                  className="w-full bg-[#070a12] border border-white/10 rounded-lg p-3 text-slate-200 font-mono text-xs leading-relaxed focus:outline-none focus:border-[#158F93] resize-none"
                />
              </div>
            </div>

            {/* Run Action */}
            <button
              onClick={handleRunTriage}
              disabled={isRunning}
              className="w-full py-3 px-4 rounded-xl text-xs font-bold uppercase tracking-wider text-white bg-gradient-to-r from-[#158F93] via-[#0284c7] to-[#0369a1] hover:from-[#179fa4] hover:to-[#0284c7] shadow-lg shadow-[#158F93]/30 disabled:opacity-50 transition-all flex items-center justify-center gap-2"
            >
              {isRunning ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin text-white" />
                  <span>Processing Email...</span>
                </>
              ) : (
                <>
                  <Play className="w-4 h-4 fill-white" />
                  <span>Run Opportunity Triage</span>
                </>
              )}
            </button>
          </div>

          {/* Right Column: Triage Result Card */}
          <div className="lg:col-span-7 rounded-2xl bg-[#0b101c] border border-white/10 p-5 shadow-xl min-h-[550px] flex flex-col justify-between">
            <div>
              {/* Header with Navigation Tabs */}
              <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-white/10 mb-4">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="font-bold text-xs text-white uppercase tracking-wider">
                    Structured Opportunity Brief
                  </span>
                </div>

                {/* Sub Tabs */}
                {result && (
                  <div className="flex items-center gap-1 bg-[#070a12] p-1 rounded-lg border border-white/10 text-xs">
                    <button
                      onClick={() => setActiveTab("card")}
                      className={`px-2.5 py-1 rounded-md transition-colors ${
                        activeTab === "card" ? "bg-[#158F93] text-white" : "text-slate-400 hover:text-white"
                      }`}
                    >
                      Card View
                    </button>
                    <button
                      onClick={() => setActiveTab("markdown")}
                      className={`px-2.5 py-1 rounded-md transition-colors ${
                        activeTab === "markdown" ? "bg-[#158F93] text-white" : "text-slate-400 hover:text-white"
                      }`}
                    >
                      Markdown
                    </button>
                    <button
                      onClick={() => setActiveTab("checklist")}
                      className={`px-2.5 py-1 rounded-md transition-colors ${
                        activeTab === "checklist" ? "bg-[#158F93] text-white" : "text-slate-400 hover:text-white"
                      }`}
                    >
                      Checklist ({result.actionChecklist.length})
                    </button>
                    <button
                      onClick={() => setActiveTab("logs")}
                      className={`px-2.5 py-1 rounded-md transition-colors ${
                        activeTab === "logs" ? "bg-[#158F93] text-white" : "text-slate-400 hover:text-white"
                      }`}
                    >
                      Audit Log
                    </button>
                  </div>
                )}
              </div>

              {/* Progress State or Placeholder */}
              {isRunning && (
                <div className="py-16 text-center space-y-4">
                  <div className="inline-block p-4 rounded-2xl bg-[#158F93]/15 border border-[#158F93]/30">
                    <RefreshCw className="w-8 h-8 text-[#38bdf8] animate-spin" />
                  </div>
                  <div className="font-bold text-sm text-white">AI Agent Processing Inbound Message</div>
                  <div className="font-mono text-xs text-[#38bdf8] max-w-sm mx-auto">{progressStep}</div>
                  <div className="w-48 h-1.5 bg-[#070a12] rounded-full mx-auto overflow-hidden">
                    <div className="w-full h-full bg-[#158F93] animate-pulse" />
                  </div>
                </div>
              )}

              {!isRunning && !result && (
                <div className="py-20 text-center space-y-3">
                  <div className="inline-block p-4 rounded-2xl bg-white/5 border border-white/10 text-slate-400">
                    <Layers className="w-8 h-8" />
                  </div>
                  <div className="text-sm font-semibold text-slate-200">No Email Triaged Yet</div>
                  <p className="text-xs text-slate-400 max-w-sm mx-auto leading-relaxed">
                    Click "Run Opportunity Triage" on the left to watch the agent parse the email, verify security invariants, and generate an action brief.
                  </p>
                </div>
              )}

              {/* Result View */}
              {!isRunning && result && (
                <div>
                  {/* Status Banner */}
                  {result.status === "not_an_opportunity" && (
                    <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-200 text-xs mb-4 flex items-start gap-3">
                      <AlertTriangle className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
                      <div>
                        <div className="font-bold text-amber-300">Message Dismissed: Non-Opportunity</div>
                        <p className="mt-1 leading-relaxed">{result.recommendation}</p>
                      </div>
                    </div>
                  )}

                  {/* Warning Alerts */}
                  {result.warnings.some((w) => w.includes("PROMPT INJECTION") || w.includes("FINANCIAL RISK")) && (
                    <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-200 text-xs mb-4 space-y-1">
                      <div className="font-bold text-red-400 flex items-center gap-2">
                        <AlertTriangle className="w-4 h-4" />
                        Security Warning & Injection Containment
                      </div>
                      {result.warnings.map((w, idx) => (
                        <div key={idx} className="font-mono text-[11px] leading-relaxed">
                          • {w}
                        </div>
                      ))}
                    </div>
                  )}

                  {/* TAB 1: Structured Card View */}
                  {activeTab === "card" && (
                    <div className="space-y-4 text-xs">
                      {/* Top Metric Strip */}
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                        <div className="p-3 rounded-xl bg-[#070a12] border border-white/5">
                          <div className="text-[10px] uppercase font-mono text-slate-400 flex items-center gap-1">
                            <Award className="w-3 h-3 text-[#38bdf8]" /> Reward
                          </div>
                          <div className="font-bold text-sm text-emerald-400 mt-1 truncate">
                            {result.reward}
                          </div>
                        </div>

                        <div className="p-3 rounded-xl bg-[#070a12] border border-white/5">
                          <div className="text-[10px] uppercase font-mono text-slate-400 flex items-center gap-1">
                            <Clock className="w-3 h-3 text-amber-400" /> Deadline
                          </div>
                          <div className="font-bold text-xs text-white mt-1 truncate">
                            {result.deadline}
                          </div>
                        </div>

                        <div className="p-3 rounded-xl bg-[#070a12] border border-white/5">
                          <div className="text-[10px] uppercase font-mono text-slate-400">Sponsor</div>
                          <div className="font-bold text-xs text-white mt-1 truncate">
                            {result.sponsor}
                          </div>
                        </div>

                        <div className="p-3 rounded-xl bg-[#070a12] border border-white/5">
                          <div className="text-[10px] uppercase font-mono text-slate-400">Missing Fields</div>
                          <div className={`font-bold text-xs mt-1 ${result.missingInformation[0] === "None identified." ? "text-emerald-400" : "text-amber-400"}`}>
                            {result.missingInformation[0] === "None identified." ? "0 Gaps" : `${result.missingInformation.length} Items`}
                          </div>
                        </div>
                      </div>

                      {/* Main Opportunity Name */}
                      <div className="p-3.5 rounded-xl bg-[#070a12] border border-white/5">
                        <div className="text-[10px] font-mono text-slate-400 uppercase tracking-wider">Opportunity Title</div>
                        <div className="font-bold text-base text-white mt-0.5">{result.opportunity}</div>
                      </div>

                      {/* Skills & Deliverables */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div className="p-3 rounded-xl bg-[#070a12] border border-white/5 space-y-1">
                          <div className="font-semibold text-slate-300">Required Skills:</div>
                          <div className="text-slate-400 leading-relaxed">{result.skills}</div>
                        </div>

                        <div className="p-3 rounded-xl bg-[#070a12] border border-white/5 space-y-1">
                          <div className="font-semibold text-slate-300">Deliverables:</div>
                          <div className="text-slate-400 leading-relaxed">{result.deliverables}</div>
                        </div>
                      </div>

                      {/* Requirements */}
                      <div className="p-3 rounded-xl bg-[#070a12] border border-white/5 space-y-1">
                        <div className="font-semibold text-slate-300">Requirements & Eligibility:</div>
                        <div className="text-slate-400 leading-relaxed">{result.requirements}</div>
                      </div>

                      {/* Links */}
                      {result.links.length > 0 && result.links[0] !== "Not specified in the email." && (
                        <div className="p-3 rounded-xl bg-[#070a12] border border-white/5 space-y-1.5">
                          <div className="font-semibold text-slate-300">Verified Hyperlinks:</div>
                          <div className="flex flex-wrap gap-2">
                            {result.links.map((link, i) => (
                              <a
                                key={i}
                                href={link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 text-[11px] font-mono text-[#38bdf8] hover:underline"
                              >
                                {link} <ExternalLink className="w-2.5 h-2.5" />
                              </a>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Recommendation */}
                      <div className="p-3.5 rounded-xl bg-gradient-to-r from-[#158F93]/10 to-transparent border border-[#158F93]/30">
                        <div className="text-[10px] font-mono text-[#38bdf8] uppercase tracking-wider font-bold">
                          Agent Recommendation:
                        </div>
                        <div className="text-slate-200 mt-1 leading-relaxed">{result.recommendation}</div>
                      </div>
                    </div>
                  )}

                  {/* TAB 2: Raw Markdown View */}
                  {activeTab === "markdown" && (
                    <div className="relative">
                      <pre className="p-4 rounded-xl bg-[#070a12] border border-white/10 text-slate-300 font-mono text-[11px] overflow-x-auto leading-relaxed max-h-[380px]">
                        {result.rawMarkdown}
                      </pre>
                    </div>
                  )}

                  {/* TAB 3: Action Checklist View */}
                  {activeTab === "checklist" && (
                    <div className="space-y-2.5">
                      <div className="text-xs text-slate-400 mb-2">
                        Sequential next steps generated for the human builder to execute:
                      </div>
                      {result.actionChecklist.map((item, i) => (
                        <div
                          key={i}
                          className="flex items-start gap-3 p-3 rounded-xl bg-[#070a12] border border-white/5 text-xs text-slate-200"
                        >
                          <span className="w-5 h-5 rounded-full bg-[#158F93]/20 border border-[#158F93]/40 text-[#38bdf8] font-mono font-bold text-[11px] flex items-center justify-center flex-shrink-0">
                            {i + 1}
                          </span>
                          <span className="leading-relaxed">{item}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* TAB 4: Audit Log View */}
                  {activeTab === "logs" && (
                    <div className="space-y-2 max-h-[380px] overflow-y-auto">
                      {result.executionLog.map((log, idx) => (
                        <div
                          key={idx}
                          className="p-3 rounded-xl bg-[#070a12] border border-white/5 text-xs space-y-1 font-mono"
                        >
                          <div className="flex items-center justify-between">
                            <span className="font-bold text-white">{log.step}</span>
                            <span
                              className={`px-2 py-0.5 rounded text-[10px] uppercase ${
                                log.status === "done"
                                  ? "bg-emerald-500/20 text-emerald-300"
                                  : log.status === "warning"
                                  ? "bg-amber-500/20 text-amber-300"
                                  : "bg-red-500/20 text-red-300"
                              }`}
                            >
                              {log.status}
                            </span>
                          </div>
                          <p className="text-slate-400 text-[11px]">{log.detail}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Bottom Actions */}
            {result && (
              <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs">
                <span className="text-slate-400 text-[11px] font-mono">
                  Schema: Standard 12-Section Format
                </span>
                <button
                  onClick={handleCopyMarkdown}
                  className="px-3.5 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-white font-medium flex items-center gap-1.5 transition-colors"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Copied Markdown!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-slate-400" />
                      <span>Copy Markdown Brief</span>
                    </>
                  )}
                </button>
              </div>
            )}
          </div>

        </div>
      </div>
    </section>
  );
}
