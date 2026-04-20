import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import {
  LayoutDashboard, FileText, Image, BookOpen, BarChart3, Settings,
  ArrowRight, Paperclip, Plus, Rocket, Mic, Palette, Mail, Bookmark,
  Sparkles, ImageIcon, LayoutTemplate, CheckCircle2
} from "lucide-react";
import logoPath from "/aida-logo.png";

const sidebarItems = [
  { icon: LayoutDashboard, label: "Dashboard", href: "/dashboard" },
  { icon: FileText, label: "Campaigns", href: "/campaigns" },
  { icon: Image, label: "Assets", href: "/assets" },
  { icon: BookOpen, label: "Briefs", href: "/briefs" },
  { icon: BarChart3, label: "Analytics", href: "/analytics" },
  { icon: Settings, label: "Settings", href: "/settings" },
];

const PLACEHOLDERS = [
  "Create a LinkedIn campaign for a new product launch...",
  "Generate webinar promotion assets for enterprise teams...",
  "Build a social media image set for our upcoming event...",
  "Write an email sequence targeting marketing directors...",
  "Create a brochure highlighting our AI platform features...",
];

const quickTemplates = [
  {
    icon: Rocket,
    title: "Product Launch",
    desc: "Announce a new product across every channel.",
    bg: "bg-violet-50",
    iconColor: "text-violet-500",
  },
  {
    icon: Mic,
    title: "Webinar Promo",
    desc: "Drive registrations with targeted assets.",
    bg: "bg-sky-50",
    iconColor: "text-sky-500",
  },
  {
    icon: Palette,
    title: "Social Image",
    desc: "On-brand visuals ready for LinkedIn and more.",
    bg: "bg-pink-50",
    iconColor: "text-pink-500",
  },
  {
    icon: Mail,
    title: "Email Sequence",
    desc: "Nurture leads with a multi-step email flow.",
    bg: "bg-amber-50",
    iconColor: "text-amber-500",
  },
  {
    icon: Bookmark,
    title: "Brochure",
    desc: "Professional 2-page brochure for any audience.",
    bg: "bg-emerald-50",
    iconColor: "text-emerald-500",
  },
];

const recentCampaigns = [
  {
    title: "Product Launch — Social Image",
    desc: "Generate a high-quality visual for LinkedIn announcing our new enterprise security feature.",
    badge: "IMAGE",
    status: "Ready",
    statusColor: "text-emerald-600 bg-emerald-50 border-emerald-200",
  },
  {
    title: "AI Solutions Brochure",
    desc: "Create a 2-page brochure highlighting AIDA AI's key features for enterprise marketing teams.",
    badge: "BROCHURE",
    status: "Ready",
    statusColor: "text-emerald-600 bg-emerald-50 border-emerald-200",
  },
  {
    title: "AI Summit Webinar Promo",
    desc: "Drive registrations for the upcoming Future of AI in Marketing webinar. Target: Marketing Directors.",
    badge: "EMAIL",
    status: "Active",
    statusColor: "text-[#6B4EFF] bg-[#EEE9FF] border-[#6B4EFF]/20",
  },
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

function useCyclePlaceholder() {
  const [idx, setIdx] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const id = setInterval(() => {
      setVisible(false);
      setTimeout(() => {
        setIdx((i) => (i + 1) % PLACEHOLDERS.length);
        setVisible(true);
      }, 400);
    }, 3500);
    return () => clearInterval(id);
  }, []);

  return { placeholder: PLACEHOLDERS[idx], visible };
}

export default function CommandCenter() {
  const [location] = useLocation();
  const [briefText, setBriefText] = useState("");
  const [activeTemplate, setActiveTemplate] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationStep, setGenerationStep] = useState(0);
  const [showPreview, setShowPreview] = useState(false);
  const [mounted, setMounted] = useState(false);
  const { placeholder, visible } = useCyclePlaceholder();

  useEffect(() => {
    setTimeout(() => setMounted(true), 50);
  }, []);

  const handleSubmit = () => {
    if (!briefText.trim()) return;
    setIsGenerating(true);
    setGenerationStep(0);
    setShowPreview(false);

    let step = 0;
    const interval = setInterval(() => {
      step++;
      if (step < AI_STEPS.length) {
        setGenerationStep(step);
      } else {
        clearInterval(interval);
        setIsGenerating(false);
        setShowPreview(true);
      }
    }, 1000);
  };

  const handleTemplateClick = (title: string) => {
    setActiveTemplate(activeTemplate === title ? null : title);
    const map: Record<string, string> = {
      "Product Launch": "Create a LinkedIn campaign for a new enterprise product launch targeting marketing directors...",
      "Webinar Promo": "Generate webinar promotion assets to drive registrations for our upcoming AI marketing event...",
      "Social Image": "Build on-brand social media images for LinkedIn and Instagram highlighting our key features...",
      "Email Sequence": "Write a 3-email nurture sequence targeting B2B marketing managers who've visited our site...",
      "Brochure": "Create a professional 2-page brochure highlighting AIDA AI's key features for enterprise marketing teams...",
    };
    if (map[title]) setBriefText(map[title]);
  };

  const userName = "Saji";
  const userInitial = userName ? userName[0].toUpperCase() : "?";

  return (
    <div className="flex min-h-screen bg-[#F5F6FA]">
      {/* Narrow Icon Sidebar */}
      <aside className="w-16 bg-white border-r border-[#E2E4EA] flex flex-col items-center py-4 gap-1 fixed left-0 top-0 h-full z-40">
        <div className="mb-6 mt-1">
          <img src={logoPath} alt="AIDA" className="w-8 h-8 object-contain" />
        </div>
        {sidebarItems.map((item) => {
          const isActive = location === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              title={item.label}
              data-testid={`sidebar-${item.label.toLowerCase()}`}
              className={`w-10 h-10 flex items-center justify-center rounded-lg transition-all duration-150 ${
                isActive
                  ? "bg-[#EEE9FF] text-[#6B4EFF]"
                  : "text-[#9CA3AF] hover:bg-[#F5F6FA] hover:text-[#6B4EFF]"
              }`}
            >
              <item.icon className="w-5 h-5" />
            </Link>
          );
        })}
      </aside>

      {/* Main area */}
      <div className="flex-1 ml-16 flex flex-col min-h-screen">
        {/* Navbar */}
        <header className="bg-white border-b border-[#E2E4EA] h-14 flex items-center justify-between px-6 sticky top-0 z-30">
          <span className="text-sm font-semibold text-[#111827]">Command Center</span>
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-[#EEE9FF] rounded-full flex items-center justify-center">
              <span className="text-xs font-bold text-[#6B4EFF]">{userInitial}</span>
            </div>
            <span className="text-sm font-medium text-[#374151] hidden sm:block">{userName} M.</span>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1">
          {/* Hero / Greeting Banner */}
          <div
            className="px-6 lg:px-8 pt-10 pb-10 relative overflow-hidden"
            style={{
              background: "linear-gradient(135deg, #faf8ff 0%, #f0ebff 40%, #e8f4ff 100%)",
            }}
          >
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  "radial-gradient(ellipse 60% 60% at 80% 50%, rgba(107,78,255,0.07) 0%, transparent 70%)",
              }}
            />
            <div
              className={`relative transition-all duration-700 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
            >
              <div className="flex items-center gap-2 mb-2">
                <Sparkles className="w-4 h-4 text-[#6B4EFF]" />
                <span className="text-xs font-semibold text-[#6B4EFF] uppercase tracking-widest">
                  AI Campaign Studio
                </span>
              </div>
              <h1 className="text-3xl font-bold text-[#111827] tracking-tight">
                Welcome Back, {userName || "there"}
              </h1>
              <p className="text-[#6B7280] mt-1.5 text-base">
                What would you like to create today?
              </p>
            </div>
          </div>

          <div className="px-6 lg:px-8 py-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Left: Brief + Templates + Preview */}
              <div className="lg:col-span-2 space-y-5">

                {/* Campaign Brief — glass card */}
                <div
                  className={`rounded-2xl border border-[#E2E4EA] overflow-hidden transition-all duration-700 ${
                    mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                  }`}
                  style={{
                    background: "rgba(255,255,255,0.85)",
                    backdropFilter: "blur(12px)",
                    boxShadow: "0 4px 24px rgba(107,78,255,0.06), 0 1px 4px rgba(0,0,0,0.04)",
                  }}
                >
                  <div className="p-5 pb-3">
                    <p className="text-xs font-semibold text-[#9CA3AF] uppercase tracking-widest mb-3">
                      Campaign Brief
                    </p>
                    <div className="relative">
                      <textarea
                        value={briefText}
                        onChange={(e) => setBriefText(e.target.value)}
                        className="w-full resize-none text-sm text-[#111827] bg-transparent outline-none leading-relaxed min-h-[130px]"
                        data-testid="input-campaign-brief"
                      />
                      {!briefText && (
                        <p
                          className={`absolute top-0 left-0 text-sm text-[#9CA3AF] pointer-events-none leading-relaxed transition-opacity duration-400 ${
                            visible ? "opacity-100" : "opacity-0"
                          }`}
                        >
                          {placeholder}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Generating state */}
                  {isGenerating && (
                    <div className="px-5 pb-4">
                      <div className="flex flex-col gap-2">
                        {AI_STEPS.map((step, i) => (
                          <div
                            key={step}
                            className={`flex items-center gap-2.5 transition-all duration-300 ${
                              i <= generationStep ? "opacity-100" : "opacity-30"
                            }`}
                          >
                            {i < generationStep ? (
                              <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                            ) : i === generationStep ? (
                              <span className="flex gap-0.5">
                                {[0, 1, 2].map((d) => (
                                  <span
                                    key={d}
                                    className="w-1.5 h-1.5 bg-[#6B4EFF] rounded-full animate-bounce"
                                    style={{ animationDelay: `${d * 150}ms` }}
                                  />
                                ))}
                              </span>
                            ) : (
                              <span className="w-4 h-4 rounded-full border border-[#E2E4EA] flex-shrink-0" />
                            )}
                            <span
                              className={`text-sm ${
                                i === generationStep ? "text-[#6B4EFF] font-medium" : i < generationStep ? "text-[#374151]" : "text-[#9CA3AF]"
                              }`}
                            >
                              {step}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="px-5 pb-4 flex items-center justify-between border-t border-[#F5F6FA] pt-3">
                    <div className="flex items-center gap-4">
                      <button
                        className="flex items-center gap-1.5 text-xs text-[#6B7280] hover:text-[#6B4EFF] transition-colors"
                        data-testid="button-add-context"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        Add Context
                      </button>
                      <button
                        className="flex items-center gap-1.5 text-xs text-[#6B7280] hover:text-[#6B4EFF] transition-colors"
                        data-testid="button-attach-assets"
                      >
                        <Paperclip className="w-3.5 h-3.5" />
                        Attach Assets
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

                {/* Quick Start Templates — cards */}
                <div
                  className={`transition-all duration-700 delay-100 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
                >
                  <p className="text-xs font-semibold text-[#9CA3AF] uppercase tracking-widest mb-3">
                    Quick Start Templates
                  </p>
                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
                    {quickTemplates.map((t) => (
                      <button
                        key={t.title}
                        onClick={() => handleTemplateClick(t.title)}
                        data-testid={`template-${t.title.toLowerCase().replace(/\s+/g, "-")}`}
                        className={`flex flex-col items-start p-3.5 rounded-xl border text-left transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md ${
                          activeTemplate === t.title
                            ? "border-[#6B4EFF] bg-[#EEE9FF] shadow-sm"
                            : "border-[#E2E4EA] bg-white hover:border-[#6B4EFF]/30"
                        }`}
                      >
                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center mb-2 ${t.bg}`}>
                          <t.icon className={`w-4 h-4 ${t.iconColor}`} />
                        </div>
                        <span className="text-xs font-semibold text-[#111827] leading-tight">{t.title}</span>
                        <span className="text-xs text-[#9CA3AF] mt-0.5 leading-tight hidden sm:block">{t.desc}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Generated Content Preview */}
                <div
                  className={`transition-all duration-700 delay-200 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
                >
                  <p className="text-xs font-semibold text-[#9CA3AF] uppercase tracking-widest mb-3">
                    Generated Content Preview
                  </p>
                  <div className="grid grid-cols-2 gap-3">
                    {previewAssets.map((asset, idx) => (
                      <div
                        key={asset.label}
                        className={`bg-white border border-[#E2E4EA] rounded-xl p-4 transition-all duration-500 ${
                          showPreview ? "opacity-100 scale-100" : "opacity-40 scale-[0.98]"
                        }`}
                        style={{ transitionDelay: showPreview ? `${idx * 80}ms` : "0ms" }}
                        data-testid={`preview-asset-${idx}`}
                      >
                        <div className={`w-full h-28 rounded-lg flex flex-col items-center justify-center gap-2 mb-3 ${asset.color}`}>
                          <asset.icon className="w-8 h-8 opacity-60" />
                          <span className="text-xs font-bold opacity-50 tracking-wide">{asset.tag}</span>
                        </div>
                        <div className="text-xs font-semibold text-[#374151]">{asset.label}</div>
                        {showPreview ? (
                          <div className="flex items-center gap-1 mt-1">
                            <CheckCircle2 className="w-3 h-3 text-emerald-500" />
                            <span className="text-xs text-emerald-600 font-medium">Generated</span>
                          </div>
                        ) : (
                          <div className="text-xs text-[#9CA3AF] mt-1">Waiting for brief...</div>
                        )}
                      </div>
                    ))}
                  </div>
                  {!showPreview && (
                    <p className="text-xs text-[#9CA3AF] text-center mt-3">
                      Your AI-generated assets will appear here
                    </p>
                  )}
                </div>
              </div>

              {/* Right: Recent Campaigns */}
              <div
                className={`space-y-4 transition-all duration-700 delay-150 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
              >
                <p className="text-xs font-semibold text-[#9CA3AF] uppercase tracking-widest">Recent Campaigns</p>
                {recentCampaigns.map((campaign, idx) => (
                  <div
                    key={idx}
                    className="bg-white border border-[#E2E4EA] rounded-xl p-4 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
                    data-testid={`campaign-card-${idx}`}
                  >
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <span className="text-xs font-bold text-[#6B4EFF] bg-[#EEE9FF] px-2 py-0.5 rounded">
                        {campaign.badge}
                      </span>
                      <span className={`text-xs font-semibold px-2 py-0.5 rounded border ${campaign.statusColor}`}>
                        {campaign.status}
                      </span>
                    </div>
                    <h4 className="text-sm font-semibold text-[#111827] leading-snug mb-1.5">{campaign.title}</h4>
                    <p className="text-xs text-[#6B7280] leading-relaxed">{campaign.desc}</p>
                  </div>
                ))}

                {/* Stats summary */}
                <div className="bg-gradient-to-br from-[#6B4EFF] to-[#8B6FFF] rounded-xl p-4 text-white">
                  <p className="text-xs font-semibold opacity-70 uppercase tracking-widest mb-3">This Month</p>
                  <div className="grid grid-cols-2 gap-3">
                    {[
                      { label: "Campaigns", value: "12" },
                      { label: "Assets", value: "48" },
                      { label: "Credits Used", value: "31" },
                      { label: "Remaining", value: "14" },
                    ].map((s) => (
                      <div key={s.label}>
                        <div className="text-xl font-bold">{s.value}</div>
                        <div className="text-xs opacity-60">{s.label}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
