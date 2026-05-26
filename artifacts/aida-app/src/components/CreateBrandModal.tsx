import { useState, useEffect, useRef } from "react";
import { X, Globe, ChevronDown, ArrowRight, Check, Building2 } from "lucide-react";
import { useBrand } from "@/context/BrandContext";
import { useLocation } from "wouter";

/* ─── Constants ─── */
const INDUSTRIES = [
  "Financial Services","Telecommunications","Manufacturing","Retail","Energy",
  "Healthcare","Mining","Technology","Insurance","Government","Other",
];

const QUESTIONS = [
  {
    q: "What are your primary marketing goals?",
    chips: ["Build brand awareness","Generate more leads","Engage existing clients","Launch new products"],
  },
  {
    q: "Who is your primary target audience?",
    chips: ["IT Decision-Makers (CIO/CTO)","C-Suite Executives","Procurement Teams","Technical Architects"],
  },
  {
    q: "What's your biggest content challenge?",
    chips: ["I don't have time","I run out of ideas","I don't see results","Something else"],
  },
];

const ANALYSIS_ITEMS = [
  "Website analysis",
  "Target audience",
  "Brand personality",
  "Logo + Colors",
  "Writing style",
  "Content themes",
  "Brand positioning",
];

const TICKER_MSGS = [
  "Discovering your brand",
  "Analysing website content",
  "Understanding target audience",
  "Extracting brand personality",
  "Mapping content themes",
  "Defining writing style",
  "Building brand positioning",
  "Finalising brand workspace",
];

type WizardStep = 1 | 2 | 3;
type Path = "url" | "scratch" | null;

/* ─── Step dot ─── */
function StepDot({ num, label, state }: { num: number; label: string; state: "done" | "active" | "future" }) {
  return (
    <div className="flex flex-col items-center gap-1.5 flex-1">
      <div
        className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-300 ${
          state === "done"
            ? "bg-[#6B4EFF] text-white"
            : state === "active"
            ? "bg-[#6B4EFF] text-white ring-4 ring-[#6B4EFF]/20"
            : "bg-[#F5F6FA] text-[#C4C9D4] border border-[#E2E4EA]"
        }`}
      >
        {state === "done" ? <Check className="w-3.5 h-3.5" /> : num}
      </div>
      <span className={`text-[10px] font-semibold text-center leading-tight ${state !== "future" ? "text-[#6B4EFF]" : "text-[#C4C9D4]"}`}>
        {label}
      </span>
    </div>
  );
}

/* ─── Main component ─── */
interface Props { onClose: () => void; }

export default function CreateBrandModal({ onClose }: Props) {
  const { createBrand } = useBrand();
  const [, navigate] = useLocation();
  const fileRef = useRef<HTMLInputElement>(null);

  /* Wizard state */
  const [step, setStep] = useState<WizardStep>(1);
  const [path, setPath] = useState<Path>(null);

  /* Step 1 — URL */
  const [urlInput, setUrlInput] = useState("");
  const [discovering, setDiscovering] = useState(false);

  /* Step 1 — Scratch */
  const [scratchOpen, setScratchOpen] = useState(false);
  const [scratchName, setScratchName] = useState("");
  const [scratchIndustry, setScratchIndustry] = useState("");
  const [scratchColor, setScratchColor] = useState("#6B4EFF");
  const [logo, setLogo] = useState<string | null>(null);
  const [scratchErrors, setScratchErrors] = useState<Record<string, string>>({});

  /* Step 2 — Questions */
  const [qIndex, setQIndex] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [timeLeft, setTimeLeft] = useState(150);

  /* Step 3 — Analysis */
  const [completedItems, setCompletedItems] = useState(0);
  const [tickerIdx, setTickerIdx] = useState(0);
  const [analysisComplete, setAnalysisComplete] = useState(false);

  /* Timer — step 2 */
  useEffect(() => {
    if (step !== 2 || timeLeft <= 0) return;
    const t = setTimeout(() => setTimeLeft((v) => v - 1), 1000);
    return () => clearTimeout(t);
  }, [step, timeLeft]);

  /* Ticker — step 3 */
  useEffect(() => {
    if (step !== 3) return;
    const t = setInterval(() => setTickerIdx((i) => (i + 1) % TICKER_MSGS.length), 2200);
    return () => clearInterval(t);
  }, [step]);

  /* Analysis items ticking */
  useEffect(() => {
    if (step !== 3) return;
    if (completedItems >= ANALYSIS_ITEMS.length) {
      const t = setTimeout(() => setAnalysisComplete(true), 500);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => setCompletedItems((c) => c + 1), 650);
    return () => clearTimeout(t);
  }, [step, completedItems]);

  /* Progress bar */
  const progressPct =
    step === 1 ? 0
    : step === 2 ? 37
    : step === 3 && !analysisComplete
      ? 68 + (completedItems / ANALYSIS_ITEMS.length) * 30
      : 100;

  const stepLabels = ["Brand basics", "Questions", "Brand Analysis"];
  const stepState = (n: number): "done" | "active" | "future" =>
    step > n ? "done" : step === n ? "active" : "future";

  const timerStr = `${Math.floor(timeLeft / 60)}:${String(timeLeft % 60).padStart(2, "0")}`;

  /* Handlers */
  const handleDiscover = () => {
    if (!urlInput.trim()) return;
    setDiscovering(true);
    setPath("url");
    setTimeout(() => {
      setDiscovering(false);
      setCompletedItems(0);
      setAnalysisComplete(false);
      setStep(3);
    }, 1000);
  };

  const handleScratchNext = () => {
    const errs: Record<string, string> = {};
    if (!scratchName.trim()) errs.name = "Brand name is required";
    if (!scratchIndustry) errs.industry = "Industry is required";
    if (Object.keys(errs).length) { setScratchErrors(errs); return; }
    setPath("scratch");
    setStep(2);
  };

  const handleAnswer = (answer: string) => {
    const newAnswers = [...answers, answer];
    setAnswers(newAnswers);
    if (qIndex < QUESTIONS.length - 1) {
      setQIndex((i) => i + 1);
    } else {
      setCompletedItems(0);
      setAnalysisComplete(false);
      setStep(3);
    }
  };

  const handleFinish = () => {
    let name = scratchName;
    let industry = scratchIndustry;
    let brandColor = scratchColor;
    if (path === "url" && urlInput) {
      try {
        const raw = urlInput.startsWith("http") ? urlInput : `https://${urlInput}`;
        const hostname = new URL(raw).hostname.replace(/^www\./, "");
        const base = hostname.split(".")[0];
        name = base.charAt(0).toUpperCase() + base.slice(1);
      } catch {
        name = urlInput;
      }
      industry = "Technology";
      brandColor = "#6B4EFF";
    }
    createBrand({
      name,
      logo,
      industry,
      description: `${name} brand workspace — powered by AIDA AI Platform.`,
      brandColor,
      secondaryColor: "#E2E4EA",
      websiteUrl: path === "url" ? urlInput : "",
    });
    onClose();
    navigate("/dashboard");
  };

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setLogo(reader.result as string);
    reader.readAsDataURL(file);
  };

  /* Ticker content (duplicated for seamless loop) */
  const tickerContent = [...TICKER_MSGS, ...TICKER_MSGS].map((msg, i) => (
    <span key={i} className="inline-flex items-center gap-1.5 mr-8 whitespace-nowrap">
      <span className="text-[#6B4EFF]">✦</span>
      <span>{msg}</span>
    </span>
  ));

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center bg-black/40 backdrop-blur-sm overflow-y-auto py-8 px-4">
      <div className="bg-[#F5F6FA] rounded-3xl shadow-2xl w-full max-w-[540px] overflow-hidden">
        {/* Close */}
        <div className="flex justify-end px-5 pt-4 pb-0">
          <button
            onClick={onClose}
            className="w-7 h-7 flex items-center justify-center rounded-full text-[#9CA3AF] hover:bg-white hover:text-[#374151] transition-all"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* ── Progress card ── */}
        <div className="mx-4 mt-2 bg-white rounded-2xl border border-[#E2E4EA] p-5 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <div>
              <p className="text-sm font-bold text-[#111827]">Let's set up your brand workspace</p>
              <p className="text-[11px] text-[#9CA3AF] mt-0.5">Step {step} of 3: {stepLabels[step - 1]}</p>
            </div>
            {step === 2 && (
              <div className="text-2xl font-black tabular-nums text-[#6B4EFF]">{timerStr}</div>
            )}
          </div>

          {/* Progress bar */}
          <div className="w-full h-1 bg-[#F5F6FA] rounded-full mb-5 overflow-hidden">
            <div
              className="h-full bg-[#6B4EFF] rounded-full transition-all duration-700 ease-in-out"
              style={{ width: `${progressPct}%` }}
            />
          </div>

          {/* Step dots */}
          <div className="flex items-start justify-between px-2">
            {stepLabels.map((label, i) => (
              <StepDot key={label} num={i + 1} label={label} state={stepState(i + 1)} />
            ))}
          </div>
        </div>

        {/* ── Content card ── */}
        <div className="mx-4 mt-3 mb-4 bg-white rounded-2xl border border-[#E2E4EA] p-6 shadow-sm">

          {/* ── STEP 1 ── */}
          {step === 1 && (
            <div className="space-y-4">
              {/* URL discovery */}
              <div
                className={`rounded-2xl border-2 p-5 transition-all duration-200 ${
                  urlInput
                    ? "border-[#6B4EFF] bg-[#EEE9FF]/20"
                    : "border-[#E2E4EA] hover:border-[#6B4EFF]/40"
                }`}
              >
                <div className="flex items-center gap-2 mb-1">
                  <Globe className="w-4 h-4 text-[#6B4EFF] flex-shrink-0" />
                  <p className="text-sm font-bold text-[#111827]">I have a website or social media</p>
                </div>
                <p className="text-[11px] text-[#6B7280] mb-3 ml-6">
                  Enter your URL and we'll automatically extract your brand details
                </p>
                <div className="relative">
                  <Globe className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#C4C9D4]" />
                  <input
                    value={urlInput}
                    onChange={(e) => setUrlInput(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleDiscover()}
                    placeholder="yourwebsite.com"
                    className="w-full border border-[#E2E4EA] rounded-xl pl-9 pr-3 py-2.5 text-sm text-[#111827] placeholder:text-[#C4C9D4] focus:outline-none focus:border-[#6B4EFF] focus:ring-1 focus:ring-[#6B4EFF]/20 transition-all"
                  />
                </div>
                <button
                  onClick={handleDiscover}
                  disabled={!urlInput.trim() || discovering}
                  className="mt-3 w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-semibold transition-all disabled:opacity-40 bg-[#6B4EFF] text-white hover:bg-[#5a3de8] hover:shadow-[0_4px_14px_rgba(107,78,255,.35)]"
                >
                  {discovering ? (
                    <>
                      <span className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Discovering...
                    </>
                  ) : "Discover My Brand"}
                </button>
              </div>

              {/* OR divider */}
              <div className="flex items-center gap-3">
                <div className="flex-1 h-px bg-[#E2E4EA]" />
                <span className="text-[10px] font-bold text-[#C4C9D4] tracking-[0.15em]">OR</span>
                <div className="flex-1 h-px bg-[#E2E4EA]" />
              </div>

              {/* Scratch */}
              {!scratchOpen ? (
                <button
                  onClick={() => setScratchOpen(true)}
                  className="w-full border-2 border-[#E2E4EA] rounded-2xl py-3.5 text-sm font-semibold text-[#374151] hover:border-[#6B4EFF]/40 hover:bg-[#EEE9FF]/15 hover:text-[#6B4EFF] transition-all"
                >
                  Create from scratch
                </button>
              ) : (
                <div className="rounded-2xl border-2 border-[#E2E4EA] p-5 space-y-4">
                  <p className="text-sm font-bold text-[#111827]">Tell us about your brand</p>

                  {/* Logo */}
                  <div>
                    <label className="text-xs font-semibold text-[#374151] block mb-1.5">Logo <span className="text-[#9CA3AF] font-normal">(optional)</span></label>
                    <div
                      onClick={() => fileRef.current?.click()}
                      className="flex items-center gap-3 border border-dashed border-[#E2E4EA] rounded-xl p-3 cursor-pointer hover:border-[#6B4EFF]/50 hover:bg-[#EEE9FF]/10 transition-all"
                    >
                      {logo ? (
                        <img src={logo} alt="logo" className="w-10 h-10 rounded-lg object-contain border border-[#E2E4EA]" />
                      ) : (
                        <div className="w-10 h-10 bg-[#F5F6FA] rounded-lg flex items-center justify-center border border-[#E2E4EA]">
                          <Building2 className="w-4 h-4 text-[#C4C9D4]" />
                        </div>
                      )}
                      <div>
                        <p className="text-xs font-semibold text-[#6B4EFF]">{logo ? "Change logo" : "Upload logo"}</p>
                        <p className="text-[10px] text-[#9CA3AF] mt-0.5">PNG, JPG, SVG</p>
                      </div>
                    </div>
                    <input ref={fileRef} type="file" accept=".png,.jpg,.jpeg,.svg" className="hidden" onChange={handleLogoUpload} />
                  </div>

                  {/* Name */}
                  <div>
                    <label className="text-xs font-semibold text-[#374151] block mb-1.5">
                      Brand Name <span className="text-red-400">*</span>
                    </label>
                    <input
                      value={scratchName}
                      onChange={(e) => { setScratchName(e.target.value); setScratchErrors((p) => ({ ...p, name: "" })); }}
                      placeholder="e.g. Cisco, Reddington"
                      className="w-full border border-[#E2E4EA] rounded-xl px-3 py-2.5 text-sm placeholder:text-[#C4C9D4] focus:outline-none focus:border-[#6B4EFF] focus:ring-1 focus:ring-[#6B4EFF]/20 transition-all"
                    />
                    {scratchErrors.name && <p className="text-xs text-red-500 mt-1">{scratchErrors.name}</p>}
                  </div>

                  {/* Industry */}
                  <div>
                    <label className="text-xs font-semibold text-[#374151] block mb-1.5">
                      Industry <span className="text-red-400">*</span>
                    </label>
                    <div className="relative">
                      <select
                        value={scratchIndustry}
                        onChange={(e) => { setScratchIndustry(e.target.value); setScratchErrors((p) => ({ ...p, industry: "" })); }}
                        className="w-full border border-[#E2E4EA] rounded-xl px-3 py-2.5 text-sm appearance-none bg-white focus:outline-none focus:border-[#6B4EFF] focus:ring-1 focus:ring-[#6B4EFF]/20 transition-all"
                      >
                        <option value="">Select industry</option>
                        {INDUSTRIES.map((i) => <option key={i} value={i}>{i}</option>)}
                      </select>
                      <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9CA3AF] pointer-events-none" />
                    </div>
                    {scratchErrors.industry && <p className="text-xs text-red-500 mt-1">{scratchErrors.industry}</p>}
                  </div>

                  {/* Brand Color */}
                  <div>
                    <label className="text-xs font-semibold text-[#374151] block mb-1.5">Brand Color</label>
                    <div className="flex items-center gap-3 border border-[#E2E4EA] rounded-xl px-3 py-2 hover:border-[#6B4EFF]/30 transition-all">
                      <input
                        type="color"
                        value={scratchColor}
                        onChange={(e) => setScratchColor(e.target.value)}
                        className="w-7 h-7 rounded cursor-pointer border-none bg-transparent"
                      />
                      <span className="text-sm font-mono text-[#374151]">{scratchColor.toUpperCase()}</span>
                    </div>
                  </div>

                  {/* Next */}
                  <button
                    onClick={handleScratchNext}
                    className="w-full flex items-center justify-center gap-2 bg-[#6B4EFF] text-white text-sm font-semibold py-2.5 rounded-xl hover:bg-[#5a3de8] transition-all hover:shadow-[0_4px_14px_rgba(107,78,255,.35)]"
                  >
                    Next
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          )}

          {/* ── STEP 2 ── */}
          {step === 2 && (
            <div>
              <h3 className="text-base font-bold text-[#111827] mb-1">Help us tailor your experience</h3>
              <p className="text-[11px] text-[#6B7280] mb-6">
                A few quick questions to personalise AIDA for {scratchName || "you"}.
              </p>

              {/* Question */}
              <div className="text-center space-y-4">
                <p className="text-sm font-semibold text-[#374151]">{QUESTIONS[qIndex].q}</p>
                <div className="flex flex-wrap justify-center gap-2">
                  {QUESTIONS[qIndex].chips.map((chip) => (
                    <button
                      key={chip}
                      onClick={() => handleAnswer(chip)}
                      className="border border-[#E2E4EA] rounded-xl px-4 py-2 text-sm font-medium text-[#374151] hover:border-[#6B4EFF] hover:bg-[#EEE9FF]/40 hover:text-[#6B4EFF] transition-all"
                    >
                      {chip}
                    </button>
                  ))}
                </div>

                <button
                  onClick={() => qIndex > 0 ? setQIndex((i) => i - 1) : setStep(1)}
                  className="text-xs text-[#9CA3AF] hover:text-[#6B7280] transition-colors"
                >
                  Back
                </button>
              </div>

              {/* Progress dots */}
              <div className="flex justify-center gap-1.5 mt-6">
                {QUESTIONS.map((_, i) => (
                  <div
                    key={i}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      i === qIndex ? "w-5 bg-[#6B4EFF]" : i < qIndex ? "w-1.5 bg-[#6B4EFF]" : "w-1.5 bg-[#E2E4EA]"
                    }`}
                  />
                ))}
              </div>

              {/* Live status ticker */}
              <div className="mt-5 pt-4 border-t border-[#F5F6FA]">
                <div className="flex items-center gap-2 text-[10px] text-[#9CA3AF]">
                  <span className="w-1.5 h-1.5 rounded-full bg-rose-400 animate-pulse flex-shrink-0" />
                  <span>Working on: {TICKER_MSGS[tickerIdx]}...</span>
                </div>
              </div>
            </div>
          )}

          {/* ── STEP 3 ── */}
          {step === 3 && (
            <div>
              {/* Scrolling marquee */}
              <div className="overflow-hidden mb-5 pb-4 border-b border-[#F5F6FA]">
                <div className="flex aida-marquee text-[11px] text-[#9CA3AF] font-medium">
                  {tickerContent}
                </div>
              </div>

              {/* Analysis grid */}
              <div className="grid grid-cols-2 gap-x-6 gap-y-3">
                {ANALYSIS_ITEMS.map((item, i) => {
                  const done   = i < completedItems;
                  const active = i === completedItems && !analysisComplete;
                  return (
                    <div key={item} className="flex items-center gap-2.5">
                      <div
                        className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-300 ${
                          done
                            ? "bg-[#6B4EFF]"
                            : "bg-[#F5F6FA] border border-[#E2E4EA]"
                        }`}
                      >
                        {done ? (
                          <Check className="w-3 h-3 text-white" />
                        ) : active ? (
                          <span className="w-3 h-3 border-2 border-[#6B4EFF]/30 border-t-[#6B4EFF] rounded-full animate-spin" />
                        ) : (
                          <span className="w-2 h-2 rounded-full bg-[#E2E4EA]" />
                        )}
                      </div>
                      <span
                        className={`text-sm transition-all duration-200 ${
                          done   ? "text-[#111827] font-semibold"
                          : active ? "text-[#374151] font-medium"
                          : "text-[#C4C9D4]"
                        }`}
                      >
                        {item}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* Completion */}
              {analysisComplete && (
                <div className="mt-7 text-center aida-fade-slide">
                  <p className="text-sm font-bold text-[#111827] mb-4">
                    🎉 All set! Your brand workspace is ready.
                  </p>
                  <button
                    onClick={handleFinish}
                    className="inline-flex items-center gap-2 bg-[#6B4EFF] text-white text-sm font-semibold px-7 py-2.5 rounded-xl hover:bg-[#5a3de8] transition-all hover:shadow-[0_4px_14px_rgba(107,78,255,.4)]"
                  >
                    Go to workspace
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
