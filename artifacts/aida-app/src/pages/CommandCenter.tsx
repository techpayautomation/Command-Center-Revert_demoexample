import { useState, useEffect, useRef } from "react";
import { Link } from "wouter";
import {
  ArrowRight, Paperclip, Plus, Palette, Mail, Bookmark,
  Sparkles, ImageIcon, LayoutTemplate, CheckCircle2, Zap, Image, FileText, BarChart3,
  Clock, TrendingUp, Rocket, Eye, ChevronDown, FolderOpen, Building2,
} from "lucide-react";
import DashboardLayout from "@/components/DashboardLayout";
import CreateProjectModal from "@/components/CreateProjectModal";
import { useUser } from "@/context/UserContext";
import { useProject, AssetType } from "@/context/ProjectContext";

/* ── Animated counter ── */
function useAnimatedCounter(target: number, duration = 900) {
  const [value, setValue] = useState(0);
  const started = useRef(false);
  useEffect(() => {
    if (started.current) return;
    started.current = true;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min((now - start) / duration, 1);
      setValue(Math.round((1 - Math.pow(1 - t, 3)) * target));
      if (t < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [target, duration]);
  return value;
}

/* ── Rotating placeholder ── */
const PLACEHOLDERS = [
  "Create a LinkedIn campaign for a new product launch...",
  "Generate webinar promotion assets for enterprise teams...",
  "Build a social media image set for our upcoming event...",
  "Write an email sequence targeting marketing directors...",
  "Create a brochure highlighting our platform features...",
];

function useCyclePlaceholder() {
  const [idx, setIdx] = useState(0);
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    const id = setInterval(() => {
      setVisible(false);
      setTimeout(() => { setIdx((i) => (i + 1) % PLACEHOLDERS.length); setVisible(true); }, 400);
    }, 3500);
    return () => clearInterval(id);
  }, []);
  return { placeholder: PLACEHOLDERS[idx], visible };
}

/* ── Asset type detection from prompt ── */
function detectAssetTypes(prompt: string): { name: string; type: AssetType }[] {
  const lower = prompt.toLowerCase();
  const results: { name: string; type: AssetType }[] = [];
  if (lower.includes("image") || lower.includes("banner") || lower.includes("social") || lower.includes("linkedin") || lower.includes("instagram")) {
    results.push({ name: "Social Media Image", type: "IMAGE" });
  }
  if (lower.includes("email") || lower.includes("nurture") || lower.includes("sequence")) {
    results.push({ name: "Email Sequence", type: "EMAIL" });
  }
  if (lower.includes("brochure") || lower.includes("pdf") || lower.includes("document")) {
    results.push({ name: "Brochure — 2-Page PDF", type: "BROCHURE" });
  }
  if (results.length === 0) {
    results.push(
      { name: "Social Media Image", type: "IMAGE" },
      { name: "Email Sequence", type: "EMAIL" },
      { name: "Banner Ad", type: "BANNER" },
      { name: "Brochure Draft", type: "BROCHURE" },
    );
  }
  return results;
}

/* ── Generation steps ── */
const GEN_STEPS = [
  "Analyzing prompt...",
  "Generating assets...",
  "Saving to project...",
  "Complete.",
];

/* ── Quick actions ── */
const quickActions = [
  { icon: Rocket, title: "Create Campaign", desc: "Launch a full campaign.", gradient: "linear-gradient(135deg,#6B4EFF,#8B6FFF)", glow: "rgba(107,78,255,.3)", href: "/campaigns" },
  { icon: Image, title: "Generate Image", desc: "On-brand visuals instantly.", gradient: "linear-gradient(135deg,#EC4899,#F472B6)", glow: "rgba(236,72,153,.28)", href: "/assets" },
  { icon: Mail, title: "Create Email", desc: "Write a nurture sequence.", gradient: "linear-gradient(135deg,#F59E0B,#FBBF24)", glow: "rgba(245,158,11,.28)", href: "/campaigns" },
  { icon: Bookmark, title: "Create Brochure", desc: "Professional 2-page PDF.", gradient: "linear-gradient(135deg,#10B981,#34D399)", glow: "rgba(16,185,129,.28)", href: "/assets" },
];

/* ── Asset icon/color map ── */
const assetMeta: Record<AssetType, { icon: typeof Image; color: string; bg: string }> = {
  IMAGE:   { icon: ImageIcon,     color: "text-violet-400", bg: "bg-violet-50" },
  EMAIL:   { icon: Mail,          color: "text-amber-400",  bg: "bg-amber-50" },
  BROCHURE:{ icon: Bookmark,      color: "text-emerald-400",bg: "bg-emerald-50" },
  BANNER:  { icon: LayoutTemplate,color: "text-sky-400",    bg: "bg-sky-50" },
  REPORT:  { icon: FileText,      color: "text-pink-400",   bg: "bg-pink-50" },
};

/* ── Activity icon map ── */
const activityMeta: Record<string, { icon: typeof Image; color: string }> = {
  IMAGE:   { icon: ImageIcon, color: "bg-violet-50 text-violet-500" },
  EMAIL:   { icon: Mail,      color: "bg-amber-50 text-amber-500" },
  BROCHURE:{ icon: Bookmark,  color: "bg-emerald-50 text-emerald-500" },
  BANNER:  { icon: LayoutTemplate, color: "bg-sky-50 text-sky-500" },
  REPORT:  { icon: FileText,  color: "bg-pink-50 text-pink-500" },
  PROJECT: { icon: FolderOpen,color: "bg-[#EEE9FF] text-[#6B4EFF]" },
};

/* ── KPI card ── */
function StatCard({ label, target, icon: Icon, color }: { label: string; target: number; icon: typeof Image; color: string }) {
  const val = useAnimatedCounter(target);
  return (
    <div
      className="bg-white border border-[#E2E4EA] rounded-2xl p-4 flex items-center gap-3 shadow-sm transition-all duration-250 hover:-translate-y-1 cursor-default group"
      onMouseEnter={(e) => { (e.currentTarget as HTMLDivElement).style.boxShadow = "0 8px 24px rgba(107,78,255,.1)"; (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(107,78,255,.2)"; }}
      onMouseLeave={(e) => { (e.currentTarget as HTMLDivElement).style.boxShadow = ""; (e.currentTarget as HTMLDivElement).style.borderColor = ""; }}
    >
      <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${color} group-hover:scale-110 transition-transform duration-200`}>
        <Icon className="w-5 h-5" />
      </div>
      <div>
        <div className="text-xl font-bold text-[#111827] tabular-nums">{val}</div>
        <div className="text-xs text-[#6B7280]">{label}</div>
      </div>
    </div>
  );
}

/* ── Main Component ── */
export default function CommandCenter() {
  const { user } = useUser();
  const { projects, activeProjectId, setActiveProjectId, assets, activity, addAssets, addActivity } = useProject();
  const displayName = user?.name?.split(" ")[0] || "";
  const activeProject = projects.find((p) => p.id === activeProjectId) ?? null;
  const projectAssets = assets.filter((a) => a.projectId === activeProjectId);

  const [showModal, setShowModal] = useState(false);
  const [showProjectMenu, setShowProjectMenu] = useState(false);
  const [briefText, setBriefText] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [genStep, setGenStep] = useState(-1);
  const [generatedItems, setGeneratedItems] = useState<ReturnType<typeof detectAssetTypes>>([]);
  const [showPreview, setShowPreview] = useState(false);
  const [hoveredPreview, setHoveredPreview] = useState<number | null>(null);
  const [mounted, setMounted] = useState(false);
  const { placeholder, visible } = useCyclePlaceholder();
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => { setTimeout(() => setMounted(true), 60); }, []);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setShowProjectMenu(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const handleSubmit = () => {
    if (!briefText.trim() || !activeProjectId) return;
    const items = detectAssetTypes(briefText);
    setIsGenerating(true);
    setGenStep(0);
    setShowPreview(false);
    setGeneratedItems(items);

    let step = 0;
    const interval = setInterval(() => {
      step++;
      if (step < GEN_STEPS.length) {
        setGenStep(step);
      } else {
        clearInterval(interval);
        setIsGenerating(false);
        setShowPreview(true);
        addAssets(items.map((item) => ({ projectId: activeProjectId!, name: item.name, type: item.type, prompt: briefText })));
        items.forEach((item) => addActivity({ text: `${item.name} generated`, time: "Just now", type: item.type }));
      }
    }, 1100);
  };

  const totalAssets = projectAssets.length;
  const allActivity = activity;

  return (
    <>
      {showModal && <CreateProjectModal onClose={() => setShowModal(false)} />}

      <DashboardLayout title="Command Center">
        {/* ── Hero ── */}
        <div
          className="px-6 lg:px-8 pt-8 pb-7 relative overflow-hidden"
          style={{ background: "linear-gradient(135deg,#faf8ff 0%,#f0ebff 45%,#e8f4ff 100%)" }}
        >
          <div className="aida-float absolute w-40 h-40 rounded-full pointer-events-none opacity-25" style={{ background: "radial-gradient(circle,#6B4EFF,transparent 70%)", top: "-24px", right: "12%", filter: "blur(32px)" }} />
          <div className="aida-float-slow absolute w-24 h-24 rounded-full pointer-events-none opacity-20" style={{ background: "radial-gradient(circle,#818CF8,transparent 70%)", bottom: "-8px", right: "28%", filter: "blur(20px)", animationDelay: "2s" }} />

          <div className={`relative transition-all duration-700 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}>
            <div className="flex items-start justify-between gap-4 flex-wrap">
              <div>
                <div className="flex items-center gap-2 mb-1.5">
                  <Sparkles className="w-4 h-4 text-[#6B4EFF]" />
                  <span className="text-xs font-semibold text-[#6B4EFF] uppercase tracking-widest">AI Campaign Studio</span>
                </div>
                <h1 className="text-3xl font-bold text-[#111827] tracking-tight">
                  {displayName ? `Welcome Back, ${displayName}` : "Welcome Back"}
                </h1>
                <p className="text-[#6B7280] mt-1 text-base">What would you like to create today?</p>
              </div>

              {/* Project controls */}
              <div className="flex items-center gap-2 flex-shrink-0">
                {/* Project selector */}
                {projects.length > 0 && (
                  <div className="relative" ref={dropdownRef}>
                    <button
                      onClick={() => setShowProjectMenu((v) => !v)}
                      className="flex items-center gap-2 bg-white border border-[#E2E4EA] rounded-xl px-3 py-2 text-sm font-medium text-[#374151] hover:border-[#6B4EFF]/30 transition-colors shadow-sm"
                      data-testid="button-project-selector"
                    >
                      <FolderOpen className="w-4 h-4 text-[#6B4EFF]" />
                      <span className="max-w-[140px] truncate">{activeProject ? `${activeProject.companyName} — ${activeProject.name}` : "Select Project"}</span>
                      <ChevronDown className="w-3.5 h-3.5 text-[#9CA3AF]" />
                    </button>
                    {showProjectMenu && (
                      <div className="absolute right-0 top-full mt-1.5 bg-white border border-[#E2E4EA] rounded-xl shadow-lg min-w-[220px] py-1.5 z-50 aida-fade-slide">
                        {projects.map((p) => (
                          <button
                            key={p.id}
                            onClick={() => { setActiveProjectId(p.id); setShowProjectMenu(false); }}
                            className={`w-full text-left flex items-center gap-2.5 px-3 py-2 text-sm transition-colors ${p.id === activeProjectId ? "text-[#6B4EFF] bg-[#EEE9FF]" : "text-[#374151] hover:bg-[#F5F6FA]"}`}
                          >
                            {p.logo ? (
                              <img src={p.logo} alt="" className="w-5 h-5 object-contain rounded flex-shrink-0" />
                            ) : (
                              <div className="w-5 h-5 bg-[#EEE9FF] rounded flex items-center justify-center flex-shrink-0">
                                <Building2 className="w-3 h-3 text-[#6B4EFF]" />
                              </div>
                            )}
                            <div className="min-w-0">
                              <p className="font-semibold leading-tight truncate">{p.name}</p>
                              <p className="text-xs text-[#9CA3AF] truncate">{p.companyName}</p>
                            </div>
                            {p.id === activeProjectId && <CheckCircle2 className="w-3.5 h-3.5 ml-auto text-[#6B4EFF] flex-shrink-0" />}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {/* Create Project button */}
                <button
                  onClick={() => setShowModal(true)}
                  className="flex items-center gap-1.5 bg-[#6B4EFF] text-white text-sm font-semibold px-4 py-2 rounded-xl hover:bg-[#5a3de8] transition-all hover:shadow-[0_4px_14px_rgba(107,78,255,.4)] hover:scale-[1.02]"
                  data-testid="button-create-project"
                >
                  <Plus className="w-4 h-4" />
                  Create Project
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="px-6 lg:px-8 py-5 space-y-5">
          {/* ── Active Project Banner ── */}
          {activeProject && (
            <div
              className={`rounded-2xl border border-[#6B4EFF]/20 bg-white p-4 flex items-center gap-4 transition-all duration-700 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
              style={{ boxShadow: "0 4px 16px rgba(107,78,255,.08)" }}
            >
              {activeProject.logo ? (
                <img src={activeProject.logo} alt="" className="w-10 h-10 object-contain rounded-xl border border-[#E2E4EA] flex-shrink-0" />
              ) : (
                <div className="w-10 h-10 bg-[#EEE9FF] rounded-xl flex items-center justify-center flex-shrink-0">
                  <Building2 className="w-5 h-5 text-[#6B4EFF]" />
                </div>
              )}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-[#6B4EFF] uppercase tracking-widest">Active Project</span>
                  <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
                </div>
                <p className="text-sm font-bold text-[#111827] truncate">{activeProject.companyName} — {activeProject.name}</p>
                {(activeProject.industry || activeProject.targetAudience) && (
                  <p className="text-xs text-[#9CA3AF] truncate">{[activeProject.industry, activeProject.targetAudience].filter(Boolean).join(" · ")}</p>
                )}
              </div>
              <div className="flex gap-4 flex-shrink-0 text-right">
                <div>
                  <p className="text-lg font-bold text-[#111827]">{totalAssets}</p>
                  <p className="text-xs text-[#9CA3AF]">Assets</p>
                </div>
                <div>
                  <p className="text-lg font-bold text-[#111827]">{projects.indexOf(activeProject) + 1}/{projects.length}</p>
                  <p className="text-xs text-[#9CA3AF]">Project</p>
                </div>
              </div>
            </div>
          )}

          {/* ── KPI Stats ── */}
          <div className={`grid grid-cols-3 gap-4 transition-all duration-700 delay-75 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}>
            <StatCard label="Assets Created" target={totalAssets + 7} icon={ImageIcon} color="text-violet-500 bg-violet-50" />
            <StatCard label="Campaigns Running" target={3} icon={Zap} color="text-sky-500 bg-sky-50" />
            <StatCard label="Pending Tasks" target={2} icon={Clock} color="text-amber-500 bg-amber-50" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {/* ── LEFT COLUMN ── */}
            <div className="lg:col-span-2 space-y-5">
              {/* Campaign Brief */}
              <div
                className={`rounded-2xl border overflow-hidden transition-all duration-700 delay-100 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"} ${!activeProject ? "border-[#E2E4EA] opacity-75" : "border-[#E2E4EA]"}`}
                style={{ background: "rgba(255,255,255,0.95)", backdropFilter: "blur(12px)", boxShadow: "0 4px 24px rgba(107,78,255,.06)" }}
              >
                <div className="p-5 pb-3">
                  <div className="flex items-center justify-between mb-3">
                    <p className="text-xs font-semibold text-[#9CA3AF] uppercase tracking-widest">Campaign Brief</p>
                    {activeProject && (
                      <span className="text-xs text-[#6B4EFF] font-semibold bg-[#EEE9FF] px-2 py-0.5 rounded-full">{activeProject.name}</span>
                    )}
                  </div>

                  {!activeProject ? (
                    <div className="text-center py-8">
                      <div className="w-12 h-12 bg-[#F5F6FA] rounded-2xl flex items-center justify-center mx-auto mb-3">
                        <FolderOpen className="w-6 h-6 text-[#C4C9D4]" />
                      </div>
                      <p className="text-sm font-semibold text-[#374151] mb-1">No active project</p>
                      <p className="text-xs text-[#9CA3AF] mb-4">Create a project before generating assets.</p>
                      <button
                        onClick={() => setShowModal(true)}
                        className="inline-flex items-center gap-1.5 bg-[#6B4EFF] text-white text-sm font-semibold px-4 py-2 rounded-xl hover:bg-[#5a3de8] transition-colors"
                        data-testid="button-create-project-inline"
                      >
                        <Plus className="w-4 h-4" />Create Project
                      </button>
                    </div>
                  ) : (
                    <>
                      <div className="relative">
                        <textarea
                          value={briefText}
                          onChange={(e) => setBriefText(e.target.value)}
                          className="w-full resize-none text-sm text-[#111827] bg-transparent outline-none leading-relaxed min-h-[100px]"
                          data-testid="input-campaign-brief"
                        />
                        {!briefText && (
                          <p className={`absolute top-0 left-0 text-sm text-[#9CA3AF] pointer-events-none leading-relaxed transition-opacity duration-400 ${visible ? "opacity-100" : "opacity-0"}`}>
                            {placeholder}
                          </p>
                        )}
                      </div>

                      {/* Generation steps */}
                      {isGenerating && (
                        <div className="space-y-2 mt-3 pt-3 border-t border-[#F5F6FA]">
                          {GEN_STEPS.map((step, i) => (
                            <div key={step} className={`flex items-center gap-2.5 transition-all duration-300 ${i <= genStep ? "opacity-100" : "opacity-25"}`}>
                              {i < genStep ? (
                                <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                              ) : i === genStep ? (
                                <span className="flex gap-0.5">{[0,1,2].map((d) => <span key={d} className="w-1.5 h-1.5 bg-[#6B4EFF] rounded-full animate-bounce" style={{ animationDelay: `${d*150}ms` }} />)}</span>
                              ) : (
                                <span className="w-4 h-4 rounded-full border border-[#E2E4EA] flex-shrink-0" />
                              )}
                              <span className={`text-sm ${i === genStep ? "text-[#6B4EFF] font-medium" : i < genStep ? "text-[#374151]" : "text-[#9CA3AF]"}`}>{step}</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </>
                  )}
                </div>

                {activeProject && (
                  <div className="px-5 pb-4 border-t border-[#F5F6FA] pt-3 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <button className="flex items-center gap-1.5 text-xs text-[#6B7280] hover:text-[#6B4EFF] transition-colors">
                        <Plus className="w-3.5 h-3.5" />Add Context
                      </button>
                      <button className="flex items-center gap-1.5 text-xs text-[#6B7280] hover:text-[#6B4EFF] transition-colors">
                        <Paperclip className="w-3.5 h-3.5" />Attach Assets
                      </button>
                    </div>
                    <button
                      onClick={handleSubmit}
                      disabled={!briefText.trim() || isGenerating}
                      data-testid="button-submit-brief"
                      className="group w-9 h-9 bg-[#6B4EFF] text-white rounded-lg flex items-center justify-center disabled:opacity-40 transition-all duration-200 hover:bg-[#5a3de8] hover:scale-110"
                      style={{ boxShadow: briefText.trim() ? "0 0 20px rgba(107,78,255,.4)" : "none" }}
                    >
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                    </button>
                  </div>
                )}
              </div>

              {/* Quick Actions */}
              <div className={`transition-all duration-700 delay-150 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}>
                <p className="text-xs font-semibold text-[#9CA3AF] uppercase tracking-widest mb-3">Quick Actions</p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {quickActions.map((t) => (
                    <Link
                      key={t.title}
                      href={t.href}
                      data-testid={`quick-action-${t.title.toLowerCase().replace(/\s+/g,"-")}`}
                      className="flex flex-col items-start p-4 rounded-2xl border border-[#E2E4EA] bg-white text-left transition-all duration-250 hover:-translate-y-1.5 cursor-pointer group"
                      onMouseEnter={(e) => { const el = e.currentTarget as HTMLAnchorElement; el.style.boxShadow = `0 8px 24px ${t.glow}`; el.style.borderColor = "rgba(107,78,255,.2)"; }}
                      onMouseLeave={(e) => { const el = e.currentTarget as HTMLAnchorElement; el.style.boxShadow = ""; el.style.borderColor = ""; }}
                    >
                      <div className="w-9 h-9 rounded-xl flex items-center justify-center mb-3 transition-transform duration-200 group-hover:scale-110" style={{ background: t.gradient }}>
                        <t.icon className="w-4 h-4 text-white" />
                      </div>
                      <span className="text-xs font-semibold text-[#111827] leading-tight">{t.title}</span>
                      <span className="text-xs text-[#9CA3AF] mt-0.5">{t.desc}</span>
                    </Link>
                  ))}
                </div>
              </div>

              {/* Generated Preview */}
              <div className={`transition-all duration-700 delay-200 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}>
                <p className="text-xs font-semibold text-[#9CA3AF] uppercase tracking-widest mb-3">Generated Content Preview</p>
                {generatedItems.length > 0 ? (
                  <div className="grid grid-cols-2 gap-3">
                    {generatedItems.map((item, idx) => {
                      const meta = assetMeta[item.type];
                      const Icon = meta.icon;
                      return (
                        <div
                          key={idx}
                          className="bg-white border border-[#E2E4EA] rounded-2xl p-4 cursor-pointer overflow-hidden transition-all duration-250 hover:-translate-y-1 group"
                          style={{ opacity: showPreview ? 1 : 0.45, transitionDelay: showPreview ? `${idx*80}ms` : "0ms" }}
                          onMouseEnter={(e) => { setHoveredPreview(idx); (e.currentTarget as HTMLDivElement).style.boxShadow = "0 8px 24px rgba(107,78,255,.1)"; }}
                          onMouseLeave={(e) => { setHoveredPreview(null); (e.currentTarget as HTMLDivElement).style.boxShadow = ""; }}
                          data-testid={`preview-asset-${idx}`}
                        >
                          <div className={`w-full h-24 rounded-xl flex flex-col items-center justify-center gap-2 mb-3 relative overflow-hidden ${meta.bg} ${meta.color} transition-transform duration-300 ${hoveredPreview === idx ? "scale-[1.03]" : ""}`}>
                            {showPreview ? (
                              <>
                                <Icon className="w-8 h-8 opacity-45" />
                                <span className="text-xs font-bold opacity-35 uppercase tracking-widest">{item.type}</span>
                              </>
                            ) : (
                              <div className="aida-shimmer absolute inset-0 rounded-xl" />
                            )}
                            {showPreview && hoveredPreview === idx && (
                              <div className="absolute inset-0 bg-black/20 rounded-xl flex items-center justify-center">
                                <div className="flex items-center gap-1.5 bg-white rounded-lg px-3 py-1.5 shadow-lg">
                                  <Eye className="w-3.5 h-3.5 text-[#6B4EFF]" />
                                  <span className="text-xs font-semibold text-[#374151]">Preview</span>
                                </div>
                              </div>
                            )}
                          </div>
                          <div className="text-xs font-semibold text-[#374151]">{item.name}</div>
                          {showPreview
                            ? <div className="flex items-center gap-1 mt-1"><CheckCircle2 className="w-3 h-3 text-emerald-500" /><span className="text-xs text-emerald-600 font-medium">Saved to {activeProject?.name}</span></div>
                            : <div className="text-xs text-[#C4C9D4] mt-1">Generating...</div>
                          }
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="border-2 border-dashed border-[#E2E4EA] rounded-2xl p-8 text-center">
                    <div className="w-10 h-10 bg-[#F5F6FA] rounded-xl mx-auto flex items-center justify-center mb-3">
                      <ImageIcon className="w-5 h-5 text-[#C4C9D4]" />
                    </div>
                    <p className="text-xs text-[#9CA3AF]">{activeProject ? "Submit a brief to generate assets" : "Create a project to get started"}</p>
                  </div>
                )}
              </div>
            </div>

            {/* ── RIGHT COLUMN ── */}
            <div className={`space-y-5 transition-all duration-700 delay-150 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}>
              {/* Recent Activity */}
              <div className="bg-white border border-[#E2E4EA] rounded-2xl p-5 shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <p className="text-xs font-semibold text-[#9CA3AF] uppercase tracking-widest">Recent Activity</p>
                  <TrendingUp className="w-3.5 h-3.5 text-[#9CA3AF]" />
                </div>
                <div className="space-y-3.5">
                  {allActivity.slice(0, 6).map((item) => {
                    const meta = activityMeta[item.type] ?? activityMeta["IMAGE"];
                    const Icon = meta.icon;
                    return (
                      <div key={item.id} className="flex items-start gap-3 group cursor-default aida-fade-slide">
                        <div className={`w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-200 ${meta.color}`}>
                          <Icon className="w-3.5 h-3.5" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-xs font-medium text-[#374151] leading-snug">{item.text}</p>
                          <p className="text-xs text-[#9CA3AF] mt-0.5">{item.time}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Project Assets (if active) */}
              {activeProject && projectAssets.length > 0 && (
                <div className="bg-white border border-[#E2E4EA] rounded-2xl p-5 shadow-sm">
                  <div className="flex items-center justify-between mb-4">
                    <p className="text-xs font-semibold text-[#9CA3AF] uppercase tracking-widest">Project Assets</p>
                    <Link href="/assets" className="text-xs text-[#6B4EFF] font-semibold hover:underline">View all →</Link>
                  </div>
                  <div className="space-y-2.5">
                    {projectAssets.slice(0, 4).map((asset) => {
                      const meta = assetMeta[asset.type];
                      const Icon = meta.icon;
                      return (
                        <div key={asset.id} className="flex items-center gap-2.5">
                          <div className={`w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 ${meta.bg} ${meta.color}`}>
                            <Icon className="w-3.5 h-3.5" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-xs font-medium text-[#374151] truncate">{asset.name}</p>
                            <p className="text-xs text-[#9CA3AF]">{asset.createdAt}</p>
                          </div>
                          <span className="text-xs font-bold text-[#6B4EFF] bg-[#EEE9FF] px-1.5 py-0.5 rounded">{asset.type}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* AI Suggestions */}
              <div className="bg-white border border-[#E2E4EA] rounded-2xl p-5 shadow-sm">
                <div className="flex items-center gap-2 mb-4">
                  <Sparkles className="w-3.5 h-3.5 text-[#6B4EFF]" />
                  <p className="text-xs font-semibold text-[#9CA3AF] uppercase tracking-widest">AI Suggestions</p>
                </div>
                <div className="space-y-2.5">
                  {[
                    { icon: Rocket, text: "Try creating a Product Launch campaign", bg: "bg-violet-50", iconColor: "text-[#6B4EFF]", hoverBg: "group-hover:bg-[#6B4EFF]" },
                    { icon: Palette, text: "Generate LinkedIn creatives for your brand", bg: "bg-pink-50", iconColor: "text-pink-500", hoverBg: "group-hover:bg-pink-500" },
                    { icon: FileText, text: "Start a webinar promo email sequence", bg: "bg-amber-50", iconColor: "text-amber-500", hoverBg: "group-hover:bg-amber-500" },
                  ].map((s, i) => (
                    <div key={i} className="flex items-center gap-3 p-3 rounded-xl hover:bg-[#EEE9FF]/50 transition-all cursor-pointer group">
                      <div className={`w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 transition-all duration-200 ${s.bg} ${s.hoverBg}`}>
                        <s.icon className={`w-4 h-4 transition-colors duration-200 ${s.iconColor} group-hover:text-white`} />
                      </div>
                      <p className="text-xs text-[#374151] flex-1 leading-snug">{s.text}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* AI Activity */}
              <div className="aida-gradient-flow rounded-2xl p-5" style={{ boxShadow: "0 8px 24px rgba(107,78,255,.3)" }}>
                <div className="flex items-center gap-2 mb-4">
                  <span className="flex gap-0.5">{[0,1,2].map((d) => <span key={d} className="w-1.5 h-1.5 bg-white/70 rounded-full animate-bounce" style={{ animationDelay: `${d*200}ms` }} />)}</span>
                  <p className="text-xs font-semibold text-white/70 uppercase tracking-widest">
                    {isGenerating ? "Generating..." : "AI Activity"}
                  </p>
                </div>
                <div className="space-y-3">
                  {isGenerating ? (
                    GEN_STEPS.map((step, i) => (
                      <div key={step} className={`flex items-center gap-2.5 transition-all duration-300 ${i <= genStep ? "opacity-100" : "opacity-30"}`}>
                        {i < genStep
                          ? <CheckCircle2 className="w-3.5 h-3.5 text-white/80 flex-shrink-0" />
                          : <span className="w-1.5 h-1.5 rounded-full bg-white/50 flex-shrink-0 animate-pulse" />
                        }
                        <span className="text-xs text-white/80">{step}</span>
                        {i === genStep && <span className="flex gap-0.5 ml-1">{[0,1,2].map((d) => <span key={d} className="w-1 h-1 bg-white/50 rounded-full animate-bounce" style={{ animationDelay: `${d*120}ms` }} />)}</span>}
                      </div>
                    ))
                  ) : (
                    ["Monitoring campaigns...", "Watching asset pipeline...", "Ready to generate..."].map((t, i) => (
                      <div key={t} className="flex items-center gap-2.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-white/50 flex-shrink-0 animate-pulse" style={{ animationDelay: `${i*0.6}s` }} />
                        <span className="text-xs text-white/75">{t}</span>
                      </div>
                    ))
                  )}
                  {showPreview && (
                    <div className="flex items-center gap-2 mt-1 border-t border-white/15 pt-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-white flex-shrink-0" />
                      <span className="text-xs text-white font-semibold">Asset successfully created.</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </DashboardLayout>
    </>
  );
}
