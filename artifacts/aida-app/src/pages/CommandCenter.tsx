import { useState, useEffect } from "react";
import { Link } from "wouter";
import {
  ArrowRight, Paperclip, Plus, Rocket, Mic, Palette, Mail, Bookmark,
  Sparkles, ImageIcon, LayoutTemplate, CheckCircle2, Zap, Image, FileText, BarChart3,
  Clock, TrendingUp
} from "lucide-react";
import DashboardLayout from "@/components/DashboardLayout";
import { useUser } from "@/context/UserContext";

const PLACEHOLDERS = [
  "Create a LinkedIn campaign for a new product launch...",
  "Generate webinar promotion assets for enterprise teams...",
  "Build a social media image set for our upcoming event...",
  "Write an email sequence targeting marketing directors...",
  "Create a brochure highlighting our AI platform features...",
];

const quickTemplates = [
  { icon: Rocket, title: "Create Campaign", desc: "Launch a full campaign brief.", bg: "bg-violet-50", iconColor: "text-violet-500", href: "/campaigns" },
  { icon: Image, title: "Generate Image", desc: "On-brand visuals in seconds.", bg: "bg-pink-50", iconColor: "text-pink-500", href: "/assets" },
  { icon: Mail, title: "Create Email", desc: "Write a nurture sequence.", bg: "bg-amber-50", iconColor: "text-amber-500", href: "/campaigns" },
  { icon: Bookmark, title: "Create Brochure", desc: "Professional 2-page PDF.", bg: "bg-emerald-50", iconColor: "text-emerald-500", href: "/assets" },
];

const AI_STEPS = [
  "Analyzing your brief...",
  "Creating campaign structure...",
  "Generating creatives...",
  "Finalizing outputs...",
];

const previewAssets = [
  { icon: ImageIcon, label: "Social Media Image", color: "bg-violet-50 text-violet-400", tag: "IMAGE" },
  { icon: LayoutTemplate, label: "Banner Ad", color: "bg-sky-50 text-sky-400", tag: "BANNER" },
  { icon: Mail, label: "Email Design", color: "bg-amber-50 text-amber-400", tag: "EMAIL" },
  { icon: Bookmark, label: "Brochure Preview", color: "bg-emerald-50 text-emerald-400", tag: "BROCHURE" },
];

const activityFeed = [
  { icon: ImageIcon, text: "Social campaign generated", time: "2 min ago", color: "bg-violet-50 text-violet-500" },
  { icon: Bookmark, text: "Brochure exported", time: "18 min ago", color: "bg-emerald-50 text-emerald-500" },
  { icon: Mail, text: "Email sequence created", time: "1 hr ago", color: "bg-amber-50 text-amber-500" },
  { icon: Rocket, text: "Product Launch campaign started", time: "3 hr ago", color: "bg-pink-50 text-pink-500" },
  { icon: BarChart3, text: "Analytics report generated", time: "Yesterday", color: "bg-sky-50 text-sky-500" },
];

const aiSuggestions = [
  { icon: Rocket, text: "Try creating a Product Launch campaign", action: "Create →" },
  { icon: Palette, text: "Generate LinkedIn creatives for your brand", action: "Generate →" },
  { icon: FileText, text: "Start a webinar promo email sequence", action: "Start →" },
];

const todayStats = [
  { label: "Assets Created", value: "7", icon: ImageIcon, color: "text-violet-500 bg-violet-50" },
  { label: "Campaigns Running", value: "3", icon: Zap, color: "text-sky-500 bg-sky-50" },
  { label: "Pending Tasks", value: "2", icon: Clock, color: "text-amber-500 bg-amber-50" },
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

export default function CommandCenter() {
  const { user } = useUser();
  const displayName = user?.name?.split(" ")[0] || "";
  const [briefText, setBriefText] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationStep, setGenerationStep] = useState(0);
  const [showPreview, setShowPreview] = useState(false);
  const [mounted, setMounted] = useState(false);
  const { placeholder, visible } = useCyclePlaceholder();

  useEffect(() => { setTimeout(() => setMounted(true), 50); }, []);

  const handleSubmit = () => {
    if (!briefText.trim()) return;
    setIsGenerating(true);
    setGenerationStep(0);
    setShowPreview(false);
    let step = 0;
    const interval = setInterval(() => {
      step++;
      if (step < AI_STEPS.length) { setGenerationStep(step); }
      else { clearInterval(interval); setIsGenerating(false); setShowPreview(true); }
    }, 1000);
  };

  return (
    <DashboardLayout title="Command Center">
      {/* Hero */}
      <div
        className="px-6 lg:px-8 pt-9 pb-8 relative overflow-hidden"
        style={{ background: "linear-gradient(135deg, #faf8ff 0%, #f0ebff 40%, #e8f4ff 100%)" }}
      >
        <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse 60% 60% at 80% 50%, rgba(107,78,255,0.07) 0%, transparent 70%)" }} />
        <div className={`relative transition-all duration-700 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}>
          <div className="flex items-center gap-2 mb-2">
            <Sparkles className="w-4 h-4 text-[#6B4EFF]" />
            <span className="text-xs font-semibold text-[#6B4EFF] uppercase tracking-widest">AI Campaign Studio</span>
          </div>
          <h1 className="text-3xl font-bold text-[#111827] tracking-tight">
            {displayName ? `Welcome Back, ${displayName}` : "Welcome Back"}
          </h1>
          <p className="text-[#6B7280] mt-1.5 text-base">What would you like to create today?</p>
        </div>
      </div>

      <div className="px-6 lg:px-8 py-6 space-y-6">
        {/* Today's Activity Stats */}
        <div className={`grid grid-cols-3 gap-4 transition-all duration-700 delay-75 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}>
          {todayStats.map((s) => (
            <div key={s.label} className="bg-white border border-[#E2E4EA] rounded-xl p-4 flex items-center gap-3 shadow-sm">
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${s.color}`}>
                <s.icon className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xl font-bold text-[#111827]">{s.value}</div>
                <div className="text-xs text-[#6B7280]">{s.label}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-5">
            {/* Campaign Brief */}
            <div
              className={`rounded-2xl border border-[#E2E4EA] overflow-hidden transition-all duration-700 delay-100 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
              style={{ background: "rgba(255,255,255,0.9)", backdropFilter: "blur(12px)", boxShadow: "0 4px 24px rgba(107,78,255,0.06), 0 1px 4px rgba(0,0,0,0.04)" }}
            >
              <div className="p-5 pb-3">
                <p className="text-xs font-semibold text-[#9CA3AF] uppercase tracking-widest mb-3">Campaign Brief</p>
                <div className="relative">
                  <textarea
                    value={briefText}
                    onChange={(e) => setBriefText(e.target.value)}
                    className="w-full resize-none text-sm text-[#111827] bg-transparent outline-none leading-relaxed min-h-[120px]"
                    data-testid="input-campaign-brief"
                  />
                  {!briefText && (
                    <p className={`absolute top-0 left-0 text-sm text-[#9CA3AF] pointer-events-none leading-relaxed transition-opacity duration-400 ${visible ? "opacity-100" : "opacity-0"}`}>
                      {placeholder}
                    </p>
                  )}
                </div>
              </div>
              {isGenerating && (
                <div className="px-5 pb-4 space-y-2">
                  {AI_STEPS.map((step, i) => (
                    <div key={step} className={`flex items-center gap-2.5 transition-all duration-300 ${i <= generationStep ? "opacity-100" : "opacity-30"}`}>
                      {i < generationStep ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                      ) : i === generationStep ? (
                        <span className="flex gap-0.5">
                          {[0, 1, 2].map((d) => <span key={d} className="w-1.5 h-1.5 bg-[#6B4EFF] rounded-full animate-bounce" style={{ animationDelay: `${d * 150}ms` }} />)}
                        </span>
                      ) : (
                        <span className="w-4 h-4 rounded-full border border-[#E2E4EA] flex-shrink-0" />
                      )}
                      <span className={`text-sm ${i === generationStep ? "text-[#6B4EFF] font-medium" : i < generationStep ? "text-[#374151]" : "text-[#9CA3AF]"}`}>{step}</span>
                    </div>
                  ))}
                </div>
              )}
              <div className="px-5 pb-4 border-t border-[#F5F6FA] pt-3 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <button className="flex items-center gap-1.5 text-xs text-[#6B7280] hover:text-[#6B4EFF] transition-colors" data-testid="button-add-context">
                    <Plus className="w-3.5 h-3.5" />Add Context
                  </button>
                  <button className="flex items-center gap-1.5 text-xs text-[#6B7280] hover:text-[#6B4EFF] transition-colors" data-testid="button-attach-assets">
                    <Paperclip className="w-3.5 h-3.5" />Attach Assets
                  </button>
                </div>
                <button
                  onClick={handleSubmit}
                  disabled={!briefText.trim() || isGenerating}
                  data-testid="button-submit-brief"
                  className="group w-9 h-9 bg-[#6B4EFF] text-white rounded-lg flex items-center justify-center disabled:opacity-40 transition-all duration-200 hover:bg-[#5a3de8] hover:scale-105 hover:shadow-[0_0_16px_rgba(107,78,255,0.4)]"
                >
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </button>
              </div>
            </div>

            {/* Quick Action Cards */}
            <div className={`transition-all duration-700 delay-150 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}>
              <p className="text-xs font-semibold text-[#9CA3AF] uppercase tracking-widest mb-3">Quick Actions</p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {quickTemplates.map((t) => (
                  <Link
                    key={t.title}
                    href={t.href}
                    data-testid={`quick-action-${t.title.toLowerCase().replace(/\s+/g, "-")}`}
                    className="flex flex-col items-start p-4 rounded-xl border border-[#E2E4EA] bg-white text-left transition-all duration-200 hover:-translate-y-1 hover:shadow-md hover:border-[#6B4EFF]/30 cursor-pointer group"
                  >
                    <div className={`w-9 h-9 rounded-lg flex items-center justify-center mb-3 ${t.bg} transition-transform duration-200 group-hover:scale-110`}>
                      <t.icon className={`w-4.5 h-4.5 ${t.iconColor}`} />
                    </div>
                    <span className="text-xs font-semibold text-[#111827] leading-tight">{t.title}</span>
                    <span className="text-xs text-[#9CA3AF] mt-0.5 leading-tight">{t.desc}</span>
                  </Link>
                ))}
              </div>
            </div>

            {/* Generated Content Preview */}
            <div className={`transition-all duration-700 delay-200 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}>
              <p className="text-xs font-semibold text-[#9CA3AF] uppercase tracking-widest mb-3">Generated Content Preview</p>
              <div className="grid grid-cols-2 gap-3">
                {previewAssets.map((asset, idx) => (
                  <div
                    key={asset.label}
                    className={`bg-white border border-[#E2E4EA] rounded-xl p-4 transition-all duration-500 ${showPreview ? "opacity-100 scale-100" : "opacity-40 scale-[0.98]"}`}
                    style={{ transitionDelay: showPreview ? `${idx * 80}ms` : "0ms" }}
                    data-testid={`preview-asset-${idx}`}
                  >
                    <div className={`w-full h-24 rounded-lg flex flex-col items-center justify-center gap-2 mb-3 ${asset.color}`}>
                      <asset.icon className="w-7 h-7 opacity-60" />
                      <span className="text-xs font-bold opacity-50 tracking-wide">{asset.tag}</span>
                    </div>
                    <div className="text-xs font-semibold text-[#374151]">{asset.label}</div>
                    {showPreview
                      ? <div className="flex items-center gap-1 mt-1"><CheckCircle2 className="w-3 h-3 text-emerald-500" /><span className="text-xs text-emerald-600 font-medium">Generated</span></div>
                      : <div className="text-xs text-[#9CA3AF] mt-1">Waiting for brief...</div>
                    }
                  </div>
                ))}
              </div>
              {!showPreview && <p className="text-xs text-[#9CA3AF] text-center mt-3">Your AI-generated assets will appear here</p>}
            </div>
          </div>

          {/* Right Column */}
          <div className={`space-y-5 transition-all duration-700 delay-150 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}>
            {/* Activity Feed */}
            <div className="bg-white border border-[#E2E4EA] rounded-xl p-5 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <p className="text-xs font-semibold text-[#9CA3AF] uppercase tracking-widest">Recent Activity</p>
                <TrendingUp className="w-3.5 h-3.5 text-[#9CA3AF]" />
              </div>
              <div className="space-y-4">
                {activityFeed.map((item, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className={`w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 ${item.color}`}>
                      <item.icon className="w-3.5 h-3.5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-medium text-[#374151] leading-snug">{item.text}</p>
                      <p className="text-xs text-[#9CA3AF] mt-0.5">{item.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* AI Suggestions */}
            <div className="bg-white border border-[#E2E4EA] rounded-xl p-5 shadow-sm">
              <div className="flex items-center gap-2 mb-4">
                <Sparkles className="w-3.5 h-3.5 text-[#6B4EFF]" />
                <p className="text-xs font-semibold text-[#9CA3AF] uppercase tracking-widest">AI Suggestions</p>
              </div>
              <div className="space-y-3">
                {aiSuggestions.map((s, i) => (
                  <div key={i} className="flex items-center gap-3 p-3 rounded-lg bg-[#F5F6FA] hover:bg-[#EEE9FF] transition-colors cursor-pointer group">
                    <div className="w-7 h-7 bg-[#EEE9FF] rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-[#6B4EFF] transition-colors">
                      <s.icon className="w-3.5 h-3.5 text-[#6B4EFF] group-hover:text-white transition-colors" />
                    </div>
                    <p className="text-xs text-[#374151] flex-1 leading-snug">{s.text}</p>
                    <span className="text-xs text-[#6B4EFF] font-semibold opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">{s.action}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* AI Live Activity */}
            <div className="bg-gradient-to-br from-[#6B4EFF] to-[#8B6FFF] rounded-xl p-5 text-white">
              <div className="flex items-center gap-2 mb-4">
                <span className="flex gap-0.5">{[0,1,2].map((d) => <span key={d} className="w-1.5 h-1.5 bg-white/60 rounded-full animate-bounce" style={{ animationDelay: `${d * 200}ms` }} />)}</span>
                <p className="text-xs font-semibold opacity-70 uppercase tracking-widest">AI Activity</p>
              </div>
              <div className="space-y-2.5">
                {["Generating social images...", "Creating email sequence...", "Processing campaign..."].map((t, i) => (
                  <div key={t} className="flex items-center gap-2.5 opacity-90">
                    <span className="w-1.5 h-1.5 rounded-full bg-white/50 flex-shrink-0" />
                    <span className="text-xs text-white/80">{t}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
