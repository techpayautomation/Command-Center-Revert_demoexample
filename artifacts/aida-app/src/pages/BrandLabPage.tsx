import { useState, useRef } from "react";
import { useLocation } from "wouter";
import DashboardLayout from "@/components/DashboardLayout";
import { useBrand, Brand } from "@/context/BrandContext";
import {
  Check, ArrowRight, ArrowLeft, Upload, X, Plus,
  Building2, Globe, Palette, FileText, Users, Sparkles,
  ChevronDown, AlertCircle, Image, Type, Megaphone, Target,
  BookOpen, Layers, Languages, Volume2,
  FolderKanban, ExternalLink, Pencil,
} from "lucide-react";
import EditBrandModal from "@/components/EditBrandModal";

/* ─── Types ─── */
interface BrandData {
  name: string;
  tagline: string;
  industry: string;
  website: string;
  logo: string | null;
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  logoLight: string | null;
  logoDark: string | null;
  guidelinesFile: string | null;
  guidelinesFileName: string;
  templateFiles: { name: string; type: string }[];
  fonts: string[];
  tone: string[];
  messagingPillars: string[];
  dos: string[];
  donts: string[];
  audiences: string[];
  personas: string[];
  competitors: string[];
  valueProposition: string;
  usp: string;
  contentTypes: string[];
  channels: string[];
  language: string;
  region: string;
  contentTone: string;
}

/* ─── Constants ─── */
const INDUSTRIES = [
  "Financial Services", "Telecommunications", "Manufacturing", "Retail", "Energy",
  "Healthcare", "Technology", "Insurance", "Government", "Automotive", "Education", "Other",
];

const TONE_OPTIONS = [
  "Professional", "Authoritative", "Friendly", "Innovative", "Empathetic",
  "Bold", "Conversational", "Technical", "Inspirational", "Trustworthy",
];

const CONTENT_TYPES = [
  "ABM Campaigns", "Email Sequences", "Social Media", "Blog / SEO",
  "Campaign Playbooks", "Event Playbooks", "Video Scripts", "Landing Pages",
  "Sales Decks", "Brochures", "Case Studies", "Thought Leadership",
];

const CHANNELS = [
  "LinkedIn", "Email", "Google Ads", "YouTube", "Instagram",
  "Twitter / X", "Website", "Events", "Partner Portals", "WhatsApp",
];

const LANGUAGES = ["English", "Hindi", "Tamil", "Telugu", "Marathi", "Kannada", "Bengali", "Arabic", "French", "German"];
const REGIONS   = ["India (All)", "South India", "North India", "West India", "APAC", "EMEA", "North America", "Global"];

const CONTENT_TONES = [
  { val: "formal",       label: "Formal",       desc: "Structured, corporate-grade" },
  { val: "balanced",     label: "Balanced",      desc: "Professional yet approachable" },
  { val: "conversational", label: "Conversational", desc: "Direct, human, relatable" },
];

const STEPS = [
  { num: 1, label: "Brand Identity",      icon: Building2 },
  { num: 2, label: "Brand Guidelines",    icon: BookOpen  },
  { num: 3, label: "Visual Assets",       icon: Layers    },
  { num: 4, label: "Audience & Positioning", icon: Target },
  { num: 5, label: "Content Preferences", icon: Megaphone },
  { num: 6, label: "Review & Launch",     icon: Sparkles  },
];

const INITIAL: BrandData = {
  name: "", tagline: "", industry: "", website: "",
  logo: null, primaryColor: "#1A7340", secondaryColor: "#E2E4EA", accentColor: "#10B981",
  logoLight: null, logoDark: null,
  guidelinesFile: null, guidelinesFileName: "",
  templateFiles: [],
  fonts: [""],
  tone: [],
  messagingPillars: ["", "", ""],
  dos: [""],
  donts: [""],
  audiences: [""],
  personas: [""],
  competitors: [""],
  valueProposition: "",
  usp: "",
  contentTypes: [],
  channels: [],
  language: "English",
  region: "India (All)",
  contentTone: "balanced",
};

/* ─── Sub-components ─── */
function StepBubble({ step, current }: { step: typeof STEPS[0]; current: number }) {
  const state = current > step.num ? "done" : current === step.num ? "active" : "future";
  return (
    <div className="flex flex-col items-center gap-1.5 flex-1 min-w-0">
      <div className={`w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300 flex-shrink-0 ${
        state === "done"   ? "bg-[#1A7340] text-white" :
        state === "active" ? "bg-[#1A7340] text-white ring-4 ring-[#1A7340]/20" :
                             "bg-[#F5F6FA] border border-[#E2E4EA] text-[#C4C9D4]"
      }`}>
        {state === "done" ? <Check className="w-4 h-4" /> : <step.icon className="w-4 h-4" />}
      </div>
      <span className={`text-[10px] font-semibold text-center leading-tight hidden sm:block ${
        state !== "future" ? "text-[#1A7340]" : "text-[#C4C9D4]"
      }`}>{step.label}</span>
    </div>
  );
}

function FieldLabel({ children, required }: { children: React.ReactNode; required?: boolean }) {
  return (
    <label className="text-xs font-semibold text-[#374151] block mb-1.5">
      {children}{required && <span className="text-red-400 ml-0.5">*</span>}
    </label>
  );
}

function Input({ value, onChange, placeholder, className = "" }: {
  value: string; onChange: (v: string) => void; placeholder?: string; className?: string;
}) {
  return (
    <input
      value={value}
      onChange={e => onChange(e.target.value)}
      placeholder={placeholder}
      className={`w-full border border-[#E2E4EA] rounded-xl px-3 py-2.5 text-sm text-[#111827] placeholder:text-[#C4C9D4] focus:outline-none focus:border-[#1A7340] focus:ring-1 focus:ring-[#1A7340]/20 transition-all bg-white ${className}`}
    />
  );
}

function Textarea({ value, onChange, placeholder, rows = 3 }: {
  value: string; onChange: (v: string) => void; placeholder?: string; rows?: number;
}) {
  return (
    <textarea
      value={value}
      onChange={e => onChange(e.target.value)}
      placeholder={placeholder}
      rows={rows}
      className="w-full border border-[#E2E4EA] rounded-xl px-3 py-2.5 text-sm text-[#111827] placeholder:text-[#C4C9D4] focus:outline-none focus:border-[#1A7340] focus:ring-1 focus:ring-[#1A7340]/20 transition-all bg-white resize-none"
    />
  );
}

function MultiInput({ values, onChange, placeholder, addLabel }: {
  values: string[]; onChange: (v: string[]) => void; placeholder?: string; addLabel?: string;
}) {
  return (
    <div className="space-y-2">
      {values.map((v, i) => (
        <div key={i} className="flex gap-2">
          <Input
            value={v}
            onChange={nv => { const a = [...values]; a[i] = nv; onChange(a); }}
            placeholder={placeholder}
          />
          {values.length > 1 && (
            <button onClick={() => onChange(values.filter((_, j) => j !== i))}
              className="w-9 h-9 flex-shrink-0 flex items-center justify-center rounded-xl border border-[#E2E4EA] text-[#9CA3AF] hover:border-red-200 hover:text-red-500 hover:bg-red-50 transition-all">
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      ))}
      <button onClick={() => onChange([...values, ""])}
        className="flex items-center gap-1.5 text-xs font-semibold text-[#1A7340] hover:underline">
        <Plus className="w-3.5 h-3.5" /> {addLabel ?? "Add another"}
      </button>
    </div>
  );
}

function ChipSelect({ options, selected, onChange, max }: {
  options: string[]; selected: string[]; onChange: (v: string[]) => void; max?: number;
}) {
  const toggle = (opt: string) => {
    if (selected.includes(opt)) onChange(selected.filter(s => s !== opt));
    else if (!max || selected.length < max) onChange([...selected, opt]);
  };
  return (
    <div className="flex flex-wrap gap-2">
      {options.map(opt => {
        const active = selected.includes(opt);
        return (
          <button key={opt} onClick={() => toggle(opt)}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all ${
              active
                ? "bg-[#1A7340] border-[#1A7340] text-white"
                : "border-[#E2E4EA] text-[#6B7280] hover:border-[#1A7340]/40 hover:text-[#1A7340] bg-white"
            }`}>
            {active && <Check className="w-3 h-3 inline mr-1" />}{opt}
          </button>
        );
      })}
    </div>
  );
}

function UploadZone({ label, hint, accept, fileName, onFile, onClear, icon: Icon = Upload }: {
  label: string; hint: string; accept: string; fileName?: string;
  onFile: (name: string, dataUrl: string) => void; onClear?: () => void;
  icon?: React.FC<{ className?: string }>;
}) {
  const ref = useRef<HTMLInputElement>(null);
  const handle = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (!f) return;
    const reader = new FileReader();
    reader.onload = () => onFile(f.name, reader.result as string);
    reader.readAsDataURL(f);
  };
  return (
    <div>
      <FieldLabel>{label}</FieldLabel>
      {fileName ? (
        <div className="flex items-center gap-3 border border-[#1A7340]/30 bg-[#E8F5EE]/30 rounded-xl px-4 py-3">
          <div className="w-8 h-8 bg-[#1A7340] rounded-lg flex items-center justify-center flex-shrink-0">
            <Icon className="w-4 h-4 text-white" />
          </div>
          <span className="text-sm font-semibold text-[#374151] flex-1 truncate">{fileName}</span>
          {onClear && (
            <button onClick={onClear} className="text-[#9CA3AF] hover:text-red-500 transition-colors">
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      ) : (
        <div
          onClick={() => ref.current?.click()}
          className="border-2 border-dashed border-[#E2E4EA] rounded-xl px-4 py-6 flex flex-col items-center gap-2 cursor-pointer hover:border-[#1A7340]/40 hover:bg-[#E8F5EE]/10 transition-all"
        >
          <div className="w-10 h-10 bg-[#F5F6FA] rounded-xl flex items-center justify-center">
            <Icon className="w-5 h-5 text-[#9CA3AF]" />
          </div>
          <p className="text-sm font-semibold text-[#374151]">{label}</p>
          <p className="text-xs text-[#9CA3AF] text-center">{hint}</p>
          <span className="text-xs font-semibold text-[#1A7340] bg-[#E8F5EE] px-3 py-1 rounded-lg mt-1">Browse files</span>
        </div>
      )}
      <input ref={ref} type="file" accept={accept} className="hidden" onChange={handle} />
    </div>
  );
}

function SectionTitle({ children, sub }: { children: React.ReactNode; sub?: string }) {
  return (
    <div className="mb-6">
      <h2 className="text-lg font-bold text-[#111827]">{children}</h2>
      {sub && <p className="text-sm text-[#6B7280] mt-1">{sub}</p>}
    </div>
  );
}

function Card({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`bg-white border border-[#E2E4EA] rounded-2xl p-6 shadow-sm ${className}`}>
      {children}
    </div>
  );
}

function Divider() {
  return <div className="border-t border-[#F0F1F5] my-5" />;
}

/* ─── Main Component ─── */
export default function BrandLabPage() {
  const [view, setView] = useState<"create" | "brands">("create");
  const [step, setStep] = useState(1);
  const [data, setData] = useState<BrandData>(INITIAL);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [launched, setLaunched] = useState(false);
  const [launching, setLaunching] = useState(false);
  const { createBrand, brands } = useBrand();
  const [, navigate] = useLocation();

  const set = <K extends keyof BrandData>(key: K, val: BrandData[K]) =>
    setData(prev => ({ ...prev, [key]: val }));

  const validate = (): boolean => {
    const errs: Record<string, string> = {};
    if (step === 1) {
      if (!data.name.trim()) errs.name = "Brand name is required";
      if (!data.industry) errs.industry = "Industry is required";
    }
    if (step === 5) {
      if (data.contentTypes.length === 0) errs.contentTypes = "Select at least one content type";
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const next = () => { if (validate()) setStep(s => Math.min(6, s + 1)); };
  const prev = () => setStep(s => Math.max(1, s - 1));

  const launch = () => {
    setLaunching(true);
    setTimeout(() => {
      createBrand({
        name: data.name || "New Brand",
        logo: data.logo,
        industry: data.industry,
        description: data.valueProposition || `${data.name} brand workspace — powered by AIDA MaaS.`,
        brandColor: data.primaryColor,
        secondaryColor: data.secondaryColor,
        websiteUrl: data.website,
      });
      setLaunching(false);
      setLaunched(true);
    }, 2200);
  };

  const progress = ((step - 1) / (STEPS.length - 1)) * 100;

  if (launched) {
    return (
      <DashboardLayout title="Brand Lab">
        <div className="flex flex-col items-center justify-center min-h-full py-20 px-4">
          <div className="w-20 h-20 bg-[#1A7340] rounded-3xl flex items-center justify-center mb-6 shadow-lg shadow-violet-200">
            <Sparkles className="w-10 h-10 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-[#111827] mb-2">Brand workspace is live!</h2>
          <p className="text-[#6B7280] text-center max-w-sm mb-8">
            <span className="font-semibold text-[#111827]">{data.name}</span> is now configured in AIDA. Every campaign, asset, and content piece will inherit these brand settings.
          </p>
          <div className="grid grid-cols-2 gap-3 mb-8 w-full max-w-sm">
            {[
              { label: "Brand name", val: data.name },
              { label: "Industry", val: data.industry },
              { label: "Content types", val: `${data.contentTypes.length} enabled` },
              { label: "Channels", val: `${data.channels.length} active` },
            ].map(r => (
              <div key={r.label} className="bg-white border border-[#E2E4EA] rounded-xl px-4 py-3 text-center shadow-sm">
                <div className="text-xs text-[#9CA3AF] mb-0.5">{r.label}</div>
                <div className="text-sm font-bold text-[#111827]">{r.val || "—"}</div>
              </div>
            ))}
          </div>
          <div className="flex gap-3">
            <button
              onClick={() => navigate("/dashboard")}
              className="flex items-center gap-2 bg-[#1A7340] text-white px-6 py-3 rounded-xl font-semibold text-sm hover:bg-[#155E35] transition-all"
            >
              Go to Command Center <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => { setStep(1); setData(INITIAL); setLaunched(false); }}
              className="flex items-center gap-2 border border-[#E2E4EA] text-[#374151] px-6 py-3 rounded-xl font-semibold text-sm hover:border-[#1A7340]/40 transition-all"
            >
              Add another brand
            </button>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout title="Brand Lab">
      <div className="px-6 lg:px-8 py-6 max-w-4xl mx-auto">

        {/* ── Header ── */}
        <div className="mb-6">
          <div className="flex items-center justify-between gap-4 flex-wrap mb-1">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 bg-[#1A7340] rounded-lg flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-white" />
              </div>
              <h1 className="text-xl font-bold text-[#111827]">Brand Lab</h1>
            </div>
            {/* ── Tab switcher ── */}
            <div className="flex items-center gap-1 bg-[#F5F6FA] rounded-xl p-1 border border-[#E2E4EA]">
              <button
                onClick={() => setView("create")}
                className={`flex items-center gap-1.5 text-xs font-semibold px-3.5 py-1.5 rounded-lg transition-all ${view === "create" ? "bg-white text-[#1A7340] shadow-sm border border-[#E2E4EA]" : "text-[#6B7280] hover:text-[#374151]"}`}
              >
                <Plus className="w-3.5 h-3.5" />
                Create Brand
              </button>
              <button
                onClick={() => setView("brands")}
                className={`flex items-center gap-1.5 text-xs font-semibold px-3.5 py-1.5 rounded-lg transition-all ${view === "brands" ? "bg-white text-[#1A7340] shadow-sm border border-[#E2E4EA]" : "text-[#6B7280] hover:text-[#374151]"}`}
              >
                <Building2 className="w-3.5 h-3.5" />
                All Brands
                {brands.length > 0 && (
                  <span className={`text-[10px] font-black px-1.5 py-0.5 rounded-md ${view === "brands" ? "bg-[#E8F5EE] text-[#1A7340]" : "bg-[#E2E4EA] text-[#6B7280]"}`}>
                    {brands.length}
                  </span>
                )}
              </button>
            </div>
          </div>
          <p className="text-sm text-[#6B7280] ml-9">
            {view === "create"
              ? "Define your brand foundation — every campaign, asset, and content piece that leaves this platform is built on top of this."
              : "All your configured brand workspaces — campaigns, projects, and assets at a glance."}
          </p>
        </div>

        {/* ── All Brands inline view ── */}
        {view === "brands" && <BrandsInlineView onCreateNew={() => setView("create")} />}

        {view === "create" && <>
        {/* ── Step rail ── */}
        <div className="bg-white border border-[#E2E4EA] rounded-2xl p-5 mb-6 shadow-sm">
          <div className="flex items-start justify-between mb-4">
            {STEPS.map((s, i) => (
              <div key={s.num} className="flex items-center flex-1 min-w-0">
                <StepBubble step={s} current={step} />
                {i < STEPS.length - 1 && (
                  <div className={`h-px flex-1 mx-1 transition-all duration-500 ${step > s.num ? "bg-[#1A7340]" : "bg-[#E2E4EA]"}`} />
                )}
              </div>
            ))}
          </div>
          <div className="w-full h-1 bg-[#F5F6FA] rounded-full overflow-hidden">
            <div
              className="h-full bg-[#1A7340] rounded-full transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="flex items-center justify-between mt-2">
            <span className="text-[11px] text-[#9CA3AF]">Step {step} of {STEPS.length}: <span className="font-semibold text-[#374151]">{STEPS[step-1].label}</span></span>
            <span className="text-[11px] text-[#9CA3AF]">{Math.round(progress)}% complete</span>
          </div>
        </div>

        {/* ── STEP 1: Brand Identity ── */}
        {step === 1 && (
          <Card>
            <SectionTitle sub="The core identity that anchors every piece of content from this brand.">
              Brand Identity
            </SectionTitle>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* Logo */}
              <div className="md:col-span-2">
                <UploadZone
                  label="Brand Logo"
                  hint="PNG, SVG, JPG — recommended 400×400px minimum"
                  accept=".png,.jpg,.jpeg,.svg,.webp"
                  icon={Image}
                  fileName={data.logo ? "Logo uploaded" : undefined}
                  onFile={(_, url) => set("logo", url)}
                  onClear={() => set("logo", null)}
                />
                {data.logo && (
                  <div className="mt-3 flex items-center gap-3">
                    <img src={data.logo} alt="logo" className="w-16 h-16 object-contain border border-[#E2E4EA] rounded-xl bg-[#F5F6FA] p-1" />
                    <div className="text-xs text-[#6B7280]">Logo preview — will be used across all generated assets</div>
                  </div>
                )}
              </div>

              {/* Brand Name */}
              <div>
                <FieldLabel required>Brand Name</FieldLabel>
                <Input value={data.name} onChange={v => { set("name", v); setErrors(e => ({...e, name:""})); }} placeholder="e.g. Cisco, HPE, Dell" />
                {errors.name && <p className="text-xs text-red-500 mt-1 flex items-center gap-1"><AlertCircle className="w-3 h-3" />{errors.name}</p>}
              </div>

              {/* Industry */}
              <div>
                <FieldLabel required>Industry</FieldLabel>
                <div className="relative">
                  <select
                    value={data.industry}
                    onChange={e => { set("industry", e.target.value); setErrors(er => ({...er, industry:""})); }}
                    className="w-full border border-[#E2E4EA] rounded-xl px-3 py-2.5 text-sm appearance-none bg-white focus:outline-none focus:border-[#1A7340] focus:ring-1 focus:ring-[#1A7340]/20 transition-all"
                  >
                    <option value="">Select industry…</option>
                    {INDUSTRIES.map(i => <option key={i}>{i}</option>)}
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9CA3AF] pointer-events-none" />
                </div>
                {errors.industry && <p className="text-xs text-red-500 mt-1 flex items-center gap-1"><AlertCircle className="w-3 h-3" />{errors.industry}</p>}
              </div>

              {/* Tagline */}
              <div>
                <FieldLabel>Brand Tagline</FieldLabel>
                <Input value={data.tagline} onChange={v => set("tagline", v)} placeholder="e.g. The bridge to possible" />
              </div>

              {/* Website */}
              <div>
                <FieldLabel>Website URL</FieldLabel>
                <div className="relative">
                  <Globe className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#C4C9D4]" />
                  <input
                    value={data.website}
                    onChange={e => set("website", e.target.value)}
                    placeholder="yourbrand.com"
                    className="w-full border border-[#E2E4EA] rounded-xl pl-9 pr-3 py-2.5 text-sm text-[#111827] placeholder:text-[#C4C9D4] focus:outline-none focus:border-[#1A7340] focus:ring-1 focus:ring-[#1A7340]/20 transition-all bg-white"
                  />
                </div>
              </div>
            </div>

            <Divider />

            {/* Brand Colors */}
            <div>
              <FieldLabel>Brand Colours</FieldLabel>
              <p className="text-xs text-[#9CA3AF] mb-4">These are applied to all generated assets, presentations, and email templates.</p>
              <div className="grid grid-cols-3 gap-4">
                {([
                  { key: "primaryColor" as const,   label: "Primary",   desc: "Main brand colour" },
                  { key: "secondaryColor" as const,  label: "Secondary", desc: "Supporting colour"  },
                  { key: "accentColor" as const,     label: "Accent",    desc: "Highlights & CTAs" },
                ] as const).map(c => (
                  <div key={c.key} className="border border-[#E2E4EA] rounded-xl p-3 flex flex-col items-center gap-2">
                    <div className="w-10 h-10 rounded-xl border border-[#E2E4EA]" style={{ background: data[c.key] }} />
                    <input
                      type="color"
                      value={data[c.key]}
                      onChange={e => set(c.key, e.target.value)}
                      className="w-full h-7 rounded cursor-pointer border border-[#E2E4EA] bg-white"
                    />
                    <div className="text-center">
                      <p className="text-xs font-semibold text-[#374151]">{c.label}</p>
                      <p className="text-[10px] text-[#9CA3AF]">{c.desc}</p>
                    </div>
                    <p className="text-[10px] font-mono text-[#6B7280]">{data[c.key].toUpperCase()}</p>
                  </div>
                ))}
              </div>
            </div>
          </Card>
        )}

        {/* ── STEP 2: Brand Guidelines ── */}
        {step === 2 && (
          <Card>
            <SectionTitle sub="Upload your official guidelines or define them here. This governs tone, style, and messaging across all outputs.">
              Brand Guidelines
            </SectionTitle>

            <UploadZone
              label="Upload Brand Guidelines Document"
              hint="PDF, Word, or PowerPoint · Max 50MB · This becomes the reference for all AI-generated content"
              accept=".pdf,.doc,.docx,.pptx,.ppt"
              icon={FileText}
              fileName={data.guidelinesFileName || undefined}
              onFile={(name) => set("guidelinesFileName", name)}
              onClear={() => set("guidelinesFileName", "")}
            />

            <Divider />

            {/* Brand Voice */}
            <div className="mb-5">
              <FieldLabel>Brand Voice & Tone</FieldLabel>
              <p className="text-xs text-[#9CA3AF] mb-3">Select up to 4 that best describe how your brand communicates.</p>
              <ChipSelect options={TONE_OPTIONS} selected={data.tone} onChange={v => set("tone", v)} max={4} />
            </div>

            <Divider />

            {/* Messaging Pillars */}
            <div className="mb-5">
              <FieldLabel>Core Messaging Pillars</FieldLabel>
              <p className="text-xs text-[#9CA3AF] mb-3">The 3–5 themes that every piece of content should reinforce.</p>
              <MultiInput
                values={data.messagingPillars}
                onChange={v => set("messagingPillars", v)}
                placeholder="e.g. Security-first innovation"
                addLabel="Add pillar"
              />
            </div>

            <Divider />

            {/* Do's and Don'ts */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <FieldLabel>Brand Do's</FieldLabel>
                <p className="text-xs text-[#9CA3AF] mb-3">Things the brand always does in communication.</p>
                <MultiInput
                  values={data.dos}
                  onChange={v => set("dos", v)}
                  placeholder="e.g. Use active voice"
                  addLabel="Add do"
                />
              </div>
              <div>
                <FieldLabel>Brand Don'ts</FieldLabel>
                <p className="text-xs text-[#9CA3AF] mb-3">Things the brand should never say or do.</p>
                <MultiInput
                  values={data.donts}
                  onChange={v => set("donts", v)}
                  placeholder="e.g. Never use jargon"
                  addLabel="Add don't"
                />
              </div>
            </div>
          </Card>
        )}

        {/* ── STEP 3: Visual Assets ── */}
        {step === 3 && (
          <Card>
            <SectionTitle sub="Upload the visual building blocks that AIDA will use when generating campaign assets and templates.">
              Visual Assets & Templates
            </SectionTitle>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <UploadZone
                label="Logo — Light Version"
                hint="For use on dark backgrounds · PNG or SVG"
                accept=".png,.svg,.jpg"
                icon={Image}
                fileName={data.logoLight ? "Light logo uploaded" : undefined}
                onFile={(_, url) => set("logoLight", url)}
                onClear={() => set("logoLight", null)}
              />
              <UploadZone
                label="Logo — Dark Version"
                hint="For use on light backgrounds · PNG or SVG"
                accept=".png,.svg,.jpg"
                icon={Image}
                fileName={data.logoDark ? "Dark logo uploaded" : undefined}
                onFile={(_, url) => set("logoDark", url)}
                onClear={() => set("logoDark", null)}
              />
            </div>

            <Divider />

            {/* Template uploads */}
            <div className="mb-5">
              <FieldLabel>Brand Templates</FieldLabel>
              <p className="text-xs text-[#9CA3AF] mb-3">
                Upload PowerPoint, Word, or Keynote templates. AIDA will match the layout and styling when generating new assets.
              </p>
              <div
                onClick={() => {
                  const el = document.createElement("input");
                  el.type = "file";
                  el.accept = ".pptx,.ppt,.docx,.doc,.key,.xlsx";
                  el.multiple = true;
                  el.onchange = (ev) => {
                    const files = Array.from((ev.target as HTMLInputElement).files ?? []);
                    set("templateFiles", [
                      ...data.templateFiles,
                      ...files.map(f => ({ name: f.name, type: f.type })),
                    ]);
                  };
                  el.click();
                }}
                className="border-2 border-dashed border-[#E2E4EA] rounded-xl px-4 py-5 flex flex-col items-center gap-2 cursor-pointer hover:border-[#1A7340]/40 hover:bg-[#E8F5EE]/10 transition-all"
              >
                <div className="w-9 h-9 bg-[#F5F6FA] rounded-xl flex items-center justify-center">
                  <Layers className="w-5 h-5 text-[#9CA3AF]" />
                </div>
                <p className="text-sm font-semibold text-[#374151]">Upload templates</p>
                <p className="text-xs text-[#9CA3AF]">PPTX, DOCX, XLSX, KEY · Multiple files supported</p>
                <span className="text-xs font-semibold text-[#1A7340] bg-[#E8F5EE] px-3 py-1 rounded-lg mt-1">Browse files</span>
              </div>
              {data.templateFiles.length > 0 && (
                <div className="mt-3 space-y-2">
                  {data.templateFiles.map((f, i) => (
                    <div key={i} className="flex items-center gap-3 bg-[#F5F6FA] border border-[#E2E4EA] rounded-xl px-3 py-2">
                      <FileText className="w-4 h-4 text-[#1A7340] flex-shrink-0" />
                      <span className="text-xs font-semibold text-[#374151] flex-1 truncate">{f.name}</span>
                      <button onClick={() => set("templateFiles", data.templateFiles.filter((_, j) => j !== i))}
                        className="text-[#9CA3AF] hover:text-red-500 transition-colors">
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <Divider />

            {/* Typography */}
            <div>
              <FieldLabel>Brand Fonts</FieldLabel>
              <p className="text-xs text-[#9CA3AF] mb-3">Enter the font names used in your brand (headings, body copy, etc.).</p>
              <MultiInput
                values={data.fonts}
                onChange={v => set("fonts", v)}
                placeholder="e.g. DM Sans, Inter, Helvetica Neue"
                addLabel="Add font"
              />
            </div>
          </Card>
        )}

        {/* ── STEP 4: Audience & Positioning ── */}
        {step === 4 && (
          <Card>
            <SectionTitle sub="Define who you're speaking to and what makes your brand the right choice for them.">
              Audience & Positioning
            </SectionTitle>

            {/* Target Audiences */}
            <div className="mb-5">
              <FieldLabel>Target Audience Segments</FieldLabel>
              <p className="text-xs text-[#9CA3AF] mb-3">Broad segments your campaigns should reach (job titles, company types, etc.).</p>
              <MultiInput
                values={data.audiences}
                onChange={v => set("audiences", v)}
                placeholder="e.g. IT Decision-Makers at mid-market enterprises"
                addLabel="Add segment"
              />
            </div>

            <Divider />

            {/* Buyer Personas */}
            <div className="mb-5">
              <FieldLabel>Named Buyer Personas</FieldLabel>
              <p className="text-xs text-[#9CA3AF] mb-3">If you have defined persona names, add them here (e.g. "The Pragmatic CIO").</p>
              <MultiInput
                values={data.personas}
                onChange={v => set("personas", v)}
                placeholder="e.g. The Pragmatic CIO"
                addLabel="Add persona"
              />
            </div>

            <Divider />

            {/* Competitors */}
            <div className="mb-5">
              <FieldLabel>Key Competitors</FieldLabel>
              <p className="text-xs text-[#9CA3AF] mb-3">Used to calibrate differentiated messaging and avoid positioning overlap.</p>
              <MultiInput
                values={data.competitors}
                onChange={v => set("competitors", v)}
                placeholder="e.g. Palo Alto Networks"
                addLabel="Add competitor"
              />
            </div>

            <Divider />

            {/* Value Prop */}
            <div className="mb-5">
              <FieldLabel>Value Proposition</FieldLabel>
              <p className="text-xs text-[#9CA3AF] mb-3">What does your brand deliver that others can't? 2–3 sentences.</p>
              <Textarea
                value={data.valueProposition}
                onChange={v => set("valueProposition", v)}
                placeholder="e.g. We help enterprise IT teams modernise infrastructure without disrupting existing operations — faster, and at lower risk than any other vendor."
                rows={4}
              />
            </div>

            {/* USP */}
            <div>
              <FieldLabel>Unique Selling Point (USP)</FieldLabel>
              <p className="text-xs text-[#9CA3AF] mb-3">The single most compelling reason a buyer should choose you. One sentence.</p>
              <Input
                value={data.usp}
                onChange={v => set("usp", v)}
                placeholder="e.g. The only platform that combines AI security, networking, and observability in one."
              />
            </div>
          </Card>
        )}

        {/* ── STEP 5: Content Preferences ── */}
        {step === 5 && (
          <Card>
            <SectionTitle sub="Tell AIDA what content to generate and how — these settings govern every campaign that runs under this brand.">
              Content Preferences
            </SectionTitle>

            {/* Content Types */}
            <div className="mb-6">
              <FieldLabel required>Content Types to Enable</FieldLabel>
              <p className="text-xs text-[#9CA3AF] mb-3">Select all that apply — AIDA will generate these formats for every campaign brief.</p>
              <ChipSelect options={CONTENT_TYPES} selected={data.contentTypes} onChange={v => set("contentTypes", v)} />
              {errors.contentTypes && (
                <p className="text-xs text-red-500 mt-2 flex items-center gap-1"><AlertCircle className="w-3 h-3" />{errors.contentTypes}</p>
              )}
            </div>

            <Divider />

            {/* Channels */}
            <div className="mb-6">
              <FieldLabel>Active Channels</FieldLabel>
              <p className="text-xs text-[#9CA3AF] mb-3">Which channels does this brand publish to?</p>
              <ChipSelect options={CHANNELS} selected={data.channels} onChange={v => set("channels", v)} />
            </div>

            <Divider />

            {/* Language & Region */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-6">
              <div>
                <FieldLabel>Primary Language</FieldLabel>
                <div className="relative">
                  <Languages className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#C4C9D4]" />
                  <select
                    value={data.language}
                    onChange={e => set("language", e.target.value)}
                    className="w-full border border-[#E2E4EA] rounded-xl pl-9 pr-8 py-2.5 text-sm appearance-none bg-white focus:outline-none focus:border-[#1A7340] focus:ring-1 focus:ring-[#1A7340]/20 transition-all"
                  >
                    {LANGUAGES.map(l => <option key={l}>{l}</option>)}
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9CA3AF] pointer-events-none" />
                </div>
              </div>
              <div>
                <FieldLabel>Target Region</FieldLabel>
                <div className="relative">
                  <Globe className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#C4C9D4]" />
                  <select
                    value={data.region}
                    onChange={e => set("region", e.target.value)}
                    className="w-full border border-[#E2E4EA] rounded-xl pl-9 pr-8 py-2.5 text-sm appearance-none bg-white focus:outline-none focus:border-[#1A7340] focus:ring-1 focus:ring-[#1A7340]/20 transition-all"
                  >
                    {REGIONS.map(r => <option key={r}>{r}</option>)}
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9CA3AF] pointer-events-none" />
                </div>
              </div>
            </div>

            <Divider />

            {/* Content Tone */}
            <div>
              <FieldLabel>Default Content Tone</FieldLabel>
              <p className="text-xs text-[#9CA3AF] mb-3">This is the baseline tone applied when generating new content for this brand.</p>
              <div className="grid grid-cols-3 gap-3">
                {CONTENT_TONES.map(t => (
                  <button
                    key={t.val}
                    onClick={() => set("contentTone", t.val)}
                    className={`flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all ${
                      data.contentTone === t.val
                        ? "border-[#1A7340] bg-[#E8F5EE]/40"
                        : "border-[#E2E4EA] hover:border-[#1A7340]/30"
                    }`}
                  >
                    <Volume2 className={`w-5 h-5 ${data.contentTone === t.val ? "text-[#1A7340]" : "text-[#9CA3AF]"}`} />
                    <div className="text-center">
                      <p className={`text-sm font-bold ${data.contentTone === t.val ? "text-[#1A7340]" : "text-[#374151]"}`}>{t.label}</p>
                      <p className="text-[10px] text-[#9CA3AF] mt-0.5">{t.desc}</p>
                    </div>
                    {data.contentTone === t.val && (
                      <div className="w-5 h-5 bg-[#1A7340] rounded-full flex items-center justify-center">
                        <Check className="w-3 h-3 text-white" />
                      </div>
                    )}
                  </button>
                ))}
              </div>
            </div>
          </Card>
        )}

        {/* ── STEP 6: Review & Launch ── */}
        {step === 6 && (
          <div className="space-y-4">
            <Card>
              <SectionTitle sub="Review everything before launching your brand workspace. You can always update these settings later.">
                Review & Launch
              </SectionTitle>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Identity */}
                <div className="bg-[#F5F6FA] border border-[#E2E4EA] rounded-xl p-4">
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-6 h-6 bg-[#1A7340] rounded-lg flex items-center justify-center">
                      <Building2 className="w-3.5 h-3.5 text-white" />
                    </div>
                    <span className="text-xs font-bold text-[#374151] uppercase tracking-wide">Brand Identity</span>
                  </div>
                  <div className="space-y-2">
                    <ReviewRow label="Name" val={data.name} />
                    <ReviewRow label="Industry" val={data.industry} />
                    <ReviewRow label="Tagline" val={data.tagline} />
                    <ReviewRow label="Website" val={data.website} />
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] text-[#9CA3AF]">Colours</span>
                      <div className="flex gap-1.5">
                        {[data.primaryColor, data.secondaryColor, data.accentColor].map((c, i) => (
                          <div key={i} className="w-5 h-5 rounded-full border border-white shadow-sm" style={{ background: c }} />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Guidelines */}
                <div className="bg-[#F5F6FA] border border-[#E2E4EA] rounded-xl p-4">
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-6 h-6 bg-[#1A7340] rounded-lg flex items-center justify-center">
                      <BookOpen className="w-3.5 h-3.5 text-white" />
                    </div>
                    <span className="text-xs font-bold text-[#374151] uppercase tracking-wide">Guidelines</span>
                  </div>
                  <div className="space-y-2">
                    <ReviewRow label="Document" val={data.guidelinesFileName || "Not uploaded"} />
                    <ReviewRow label="Tone words" val={data.tone.join(", ") || "None selected"} />
                    <ReviewRow label="Pillars" val={data.messagingPillars.filter(Boolean).length + " defined"} />
                    <ReviewRow label="Do's" val={data.dos.filter(Boolean).length + " rules"} />
                    <ReviewRow label="Don'ts" val={data.donts.filter(Boolean).length + " rules"} />
                  </div>
                </div>

                {/* Visual Assets */}
                <div className="bg-[#F5F6FA] border border-[#E2E4EA] rounded-xl p-4">
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-6 h-6 bg-[#1A7340] rounded-lg flex items-center justify-center">
                      <Layers className="w-3.5 h-3.5 text-white" />
                    </div>
                    <span className="text-xs font-bold text-[#374151] uppercase tracking-wide">Visual Assets</span>
                  </div>
                  <div className="space-y-2">
                    <ReviewRow label="Logo" val={data.logo ? "Uploaded" : "Not uploaded"} />
                    <ReviewRow label="Light logo" val={data.logoLight ? "Uploaded" : "Not uploaded"} />
                    <ReviewRow label="Dark logo" val={data.logoDark ? "Uploaded" : "Not uploaded"} />
                    <ReviewRow label="Templates" val={data.templateFiles.length + " file(s)"} />
                    <ReviewRow label="Fonts" val={data.fonts.filter(Boolean).join(", ") || "Not specified"} />
                  </div>
                </div>

                {/* Audience */}
                <div className="bg-[#F5F6FA] border border-[#E2E4EA] rounded-xl p-4">
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-6 h-6 bg-[#1A7340] rounded-lg flex items-center justify-center">
                      <Users className="w-3.5 h-3.5 text-white" />
                    </div>
                    <span className="text-xs font-bold text-[#374151] uppercase tracking-wide">Audience</span>
                  </div>
                  <div className="space-y-2">
                    <ReviewRow label="Segments" val={data.audiences.filter(Boolean).length + " defined"} />
                    <ReviewRow label="Personas" val={data.personas.filter(Boolean).length + " defined"} />
                    <ReviewRow label="Competitors" val={data.competitors.filter(Boolean).length + " tracked"} />
                    <ReviewRow label="USP" val={data.usp ? "Defined" : "Not set"} />
                  </div>
                </div>

                {/* Content prefs */}
                <div className="md:col-span-2 bg-[#F5F6FA] border border-[#E2E4EA] rounded-xl p-4">
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-6 h-6 bg-[#1A7340] rounded-lg flex items-center justify-center">
                      <Megaphone className="w-3.5 h-3.5 text-white" />
                    </div>
                    <span className="text-xs font-bold text-[#374151] uppercase tracking-wide">Content Preferences</span>
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    <ReviewRow label="Content types" val={data.contentTypes.length + " enabled"} />
                    <ReviewRow label="Channels" val={data.channels.length + " active"} />
                    <ReviewRow label="Language" val={data.language} />
                    <ReviewRow label="Region" val={data.region} />
                  </div>
                  <div className="mt-3">
                    <ReviewRow label="Content tone" val={CONTENT_TONES.find(t => t.val === data.contentTone)?.label ?? "—"} />
                  </div>
                </div>
              </div>
            </Card>

            {/* Launch CTA */}
            <div className="bg-[#1A7340] rounded-2xl p-6 text-center shadow-lg shadow-violet-200">
              <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-3">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-lg font-bold text-white mb-1">Ready to launch {data.name || "your brand"}?</h3>
              <p className="text-sm text-white/70 mb-6">
                Every campaign, asset, and content piece will be generated using these brand settings. You can edit them anytime.
              </p>
              <button
                onClick={launch}
                disabled={launching}
                className="inline-flex items-center gap-2 bg-white text-[#1A7340] px-8 py-3.5 rounded-xl font-bold text-sm hover:bg-[#F5F6FA] transition-all disabled:opacity-60 hover:shadow-lg"
              >
                {launching ? (
                  <>
                    <span className="w-4 h-4 border-2 border-[#1A7340]/30 border-t-[#1A7340] rounded-full animate-spin" />
                    Building workspace…
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    Launch Brand Workspace
                  </>
                )}
              </button>
            </div>
          </div>
        )}

        {/* ── Navigation ── */}
        <div className="flex items-center justify-between mt-6">
          <button
            onClick={prev}
            disabled={step === 1}
            className="flex items-center gap-2 border border-[#E2E4EA] text-[#374151] px-5 py-2.5 rounded-xl font-semibold text-sm hover:border-[#1A7340]/40 transition-all disabled:opacity-30 disabled:cursor-not-allowed"
          >
            <ArrowLeft className="w-4 h-4" /> Back
          </button>

          {step < 6 && (
            <button
              onClick={next}
              className="flex items-center gap-2 bg-[#1A7340] text-white px-6 py-2.5 rounded-xl font-semibold text-sm hover:bg-[#155E35] transition-all hover:shadow-[0_4px_14px_rgba(26,115,64,.35)]"
            >
              Continue <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
        </>}
      </div>
    </DashboardLayout>
  );
}

/* ─── All Brands inline view ─── */
const INDUSTRY_COLORS: Record<string, string> = {
  "Financial Services": "text-sky-600 bg-sky-50 border-sky-200",
  Technology:           "text-emerald-700 bg-emerald-50 border-emerald-200",
  Healthcare:           "text-emerald-600 bg-emerald-50 border-emerald-200",
  Manufacturing:        "text-orange-600 bg-orange-50 border-orange-200",
  Retail:               "text-amber-600 bg-amber-50 border-amber-200",
  Telecommunications:   "text-blue-600 bg-blue-50 border-blue-200",
  Insurance:            "text-indigo-600 bg-indigo-50 border-indigo-200",
  Automotive:           "text-red-600 bg-red-50 border-red-200",
  Education:            "text-pink-600 bg-pink-50 border-pink-200",
  Other:                "text-gray-600 bg-gray-50 border-gray-200",
};

function StatPill({ icon: Icon, value, label, color }: {
  icon: React.FC<{ className?: string }>; value: number; label: string; color: string;
}) {
  return (
    <div className={`flex items-center gap-1 px-2 py-1 rounded-lg border text-[11px] font-semibold ${color}`}>
      <Icon className="w-3 h-3 flex-shrink-0" />
      <span className="font-black">{value}</span>
      <span className="opacity-75">{label}</span>
    </div>
  );
}

function BrandsInlineView({ onCreateNew }: { onCreateNew: () => void }) {
  const { brands, getBrandProjects, assets, activeCampaigns, setActiveBrandId } = useBrand();
  const [, navigate] = useLocation();

  if (brands.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-4" style={{ background: "linear-gradient(135deg,#E8F5EE,#F5F6FA)" }}>
          <Building2 className="w-7 h-7 text-[#1A7340]" />
        </div>
        <h3 className="text-sm font-bold text-[#111827] mb-1">No brands yet</h3>
        <p className="text-xs text-[#6B7280] max-w-xs mb-5">
          Create your first brand workspace — campaigns, assets, and content will be built on top of it.
        </p>
        <button
          onClick={onCreateNew}
          className="inline-flex items-center gap-2 bg-[#1A7340] text-white text-sm font-semibold px-5 py-2.5 rounded-xl hover:bg-[#155E35] transition-all"
        >
          <Sparkles className="w-4 h-4" />
          Create First Brand
        </button>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
      {brands.map((b) => {
        const projects   = getBrandProjects(b.id);
        const brandAssets = assets.filter(a => a.brandId === b.id);
        const campaigns  = activeCampaigns.filter(c => c.brandId === b.id);
        const files      = b.libraryFiles.length;
        const industryClass = INDUSTRY_COLORS[b.industry] ?? INDUSTRY_COLORS["Other"];

        return (
          <BrandInlineCard
            key={b.id}
            brand={b}
            projectCount={projects.length}
            assetCount={brandAssets.length}
            campaignCount={campaigns.length}
            fileCount={files}
            industryClass={industryClass}
            onOpen={() => { setActiveBrandId(b.id); navigate("/dashboard"); }}
          />
        );
      })}

      {/* Add another */}
      <button
        onClick={onCreateNew}
        className="border-2 border-dashed border-[#E2E4EA] rounded-2xl p-5 flex flex-col items-center justify-center gap-2.5 hover:border-[#1A7340]/40 hover:bg-[#E8F5EE]/20 transition-all min-h-[180px] group"
      >
        <div className="w-10 h-10 bg-[#E8F5EE] rounded-xl flex items-center justify-center group-hover:bg-[#1A7340] transition-colors">
          <Plus className="w-4 h-4 text-[#1A7340] group-hover:text-white transition-colors" />
        </div>
        <div className="text-center">
          <p className="text-xs font-semibold text-[#1A7340]">New Brand</p>
          <p className="text-[11px] text-[#9CA3AF] mt-0.5">Start the wizard</p>
        </div>
      </button>
    </div>
  );
}

function BrandInlineCard({ brand, projectCount, assetCount, campaignCount, fileCount, industryClass, onOpen }: {
  brand: Brand; projectCount: number; assetCount: number; campaignCount: number; fileCount: number;
  industryClass: string; onOpen: () => void;
}) {
  const [showEdit, setShowEdit] = useState(false);
  return (
    <>
      {showEdit && <EditBrandModal brand={brand} onClose={() => setShowEdit(false)} />}
      <div
        className="bg-white border border-[#E2E4EA] rounded-2xl shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md flex flex-col overflow-hidden"
        onMouseEnter={e => (e.currentTarget.style.borderColor = "rgba(26,115,64,0.25)")}
        onMouseLeave={e => (e.currentTarget.style.borderColor = "#E2E4EA")}
      >
        {/* colour strip */}
        <div className="h-1 w-full" style={{ background: `linear-gradient(90deg,${brand.brandColor},${brand.secondaryColor || brand.brandColor}88)` }} />

        <div className="p-4 flex flex-col gap-3 flex-1">
          {/* Header row */}
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5 min-w-0">
              {brand.logo ? (
                <img src={brand.logo} alt={brand.name} className="w-9 h-9 object-contain rounded-lg border border-[#E2E4EA] bg-[#F5F6FA] p-0.5 flex-shrink-0" />
              ) : (
                <div className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: brand.brandColor + "18" }}>
                  <Building2 className="w-4 h-4" style={{ color: brand.brandColor }} />
                </div>
              )}
              <div className="min-w-0">
                <p className="text-sm font-bold text-[#111827] truncate">{brand.name}</p>
                {brand.websiteUrl && (
                  <a href={brand.websiteUrl.startsWith("http") ? brand.websiteUrl : `https://${brand.websiteUrl}`}
                    target="_blank" rel="noreferrer"
                    onClick={e => e.stopPropagation()}
                    className="text-[11px] text-[#1A7340] flex items-center gap-0.5 hover:underline">
                    <ExternalLink className="w-2.5 h-2.5" />
                    <span className="truncate max-w-[100px]">{brand.websiteUrl.replace(/^https?:\/\//, "")}</span>
                  </a>
                )}
              </div>
            </div>
            <button onClick={() => setShowEdit(true)}
              className="w-6 h-6 flex-shrink-0 flex items-center justify-center rounded-md text-[#C4C9D4] hover:text-[#1A7340] hover:bg-[#E8F5EE] transition-colors">
              <Pencil className="w-3 h-3" />
            </button>
          </div>

          {brand.industry && (
            <span className={`self-start text-[11px] font-semibold px-2 py-0.5 rounded border ${industryClass}`}>{brand.industry}</span>
          )}

          {/* Stat pills */}
          <div className="flex flex-wrap gap-1.5">
            <StatPill icon={Megaphone}    value={campaignCount} label="campaigns" color="text-emerald-700 bg-emerald-50 border-violet-100" />
            <StatPill icon={FolderKanban} value={projectCount}  label="projects"  color="text-sky-600 bg-sky-50 border-sky-100" />
            <StatPill icon={Layers}       value={assetCount}    label="assets"    color="text-emerald-600 bg-emerald-50 border-emerald-100" />
            <StatPill icon={FileText}     value={fileCount}     label="files"     color="text-amber-600 bg-amber-50 border-amber-100" />
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2 pt-2.5 border-t border-[#F5F6FA] mt-auto">
            <button onClick={onOpen}
              className="flex-1 flex items-center justify-center gap-1 text-[11px] font-semibold text-white bg-[#1A7340] px-3 py-2 rounded-lg hover:bg-[#155E35] transition-all">
              Open Brand <ArrowRight className="w-3 h-3" />
            </button>
            <button onClick={() => setShowEdit(true)}
              className="flex items-center gap-1 text-[11px] font-semibold text-[#6B7280] border border-[#E2E4EA] px-3 py-2 rounded-lg hover:border-[#1A7340]/30 hover:text-[#1A7340] hover:bg-[#E8F5EE]/30 transition-all">
              <Pencil className="w-2.5 h-2.5" /> Edit
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

/* ─── Helper ─── */
function ReviewRow({ label, val }: { label: string; val: string }) {
  return (
    <div className="flex items-start justify-between gap-2">
      <span className="text-[11px] text-[#9CA3AF] flex-shrink-0">{label}</span>
      <span className="text-[11px] font-semibold text-[#374151] text-right truncate max-w-[60%]">{val || "—"}</span>
    </div>
  );
}
