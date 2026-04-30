import { useEffect, useRef, useState } from "react";
import { Link } from "wouter";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  ArrowRight, Sparkles, Target, Zap, BarChart3,
  Image, Mail, Bookmark, Video, FileText, Search,
  Globe, PenLine, TrendingUp, Layers,
  Megaphone, CalendarDays, Crosshair, DollarSign, Compass,
} from "lucide-react";

/* ─────────────────────────────────────────
   Intersection-observer hook for fade-ins
───────────────────────────────────────── */
function useInView(threshold = 0.15) {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, visible };
}

/* ─────────────────────────────────────────
   Hero preview cards
───────────────────────────────────────── */
const previewCards = [
  {
    tag: "LINKEDIN CAMPAIGN",
    tagColor: "text-[#6B4EFF] bg-[#EEE9FF]",
    icon: Image,
    iconBg: "bg-violet-50 text-violet-400",
    title: "Product Launch — Social Image",
    sub: "1200 × 627 · Brand Approved",
    glowing: true,
  },
  {
    tag: "EMAIL SEQUENCE",
    tagColor: "text-amber-600 bg-amber-50",
    icon: Mail,
    iconBg: "bg-amber-50 text-amber-400",
    title: "3-Part Nurture Sequence",
    sub: "Enterprise · Marketing Directors",
    glowing: false,
  },
  {
    tag: "BROCHURE DRAFT",
    tagColor: "text-emerald-600 bg-emerald-50",
    icon: Bookmark,
    iconBg: "bg-emerald-50 text-emerald-400",
    title: "AI Solutions — 2-Page Brochure",
    sub: "A4 · PDF Ready",
    glowing: false,
  },
];

function HeroPreview() {
  const [active, setActive] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setActive((i) => (i + 1) % previewCards.length), 2800);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="relative w-full max-w-md mx-auto lg:mx-0">
      {/* Glow blob */}
      <div
        className="absolute -inset-8 rounded-3xl pointer-events-none"
        style={{ background: "radial-gradient(ellipse 80% 60% at 60% 40%, rgba(107,78,255,0.13) 0%, transparent 70%)" }}
      />
      {/* Orbiting dot */}
      <div className="absolute -top-3 -right-3 w-6 h-6 bg-[#6B4EFF] rounded-full opacity-30 animate-ping" />
      <div className="absolute -top-3 -right-3 w-6 h-6 bg-[#6B4EFF] rounded-full" style={{ boxShadow: "0 0 16px rgba(107,78,255,0.5)" }} />

      {/* AI activity badge */}
      <div className="absolute -top-5 left-6 flex items-center gap-1.5 bg-white border border-[#E2E4EA] rounded-full px-3 py-1.5 shadow-md z-10">
        <span className="flex gap-0.5">
          {[0, 1, 2].map((d) => (
            <span key={d} className="w-1.5 h-1.5 bg-[#6B4EFF] rounded-full animate-bounce" style={{ animationDelay: `${d * 180}ms` }} />
          ))}
        </span>
        <span className="text-xs font-semibold text-[#6B4EFF]">AI Generating</span>
      </div>

      {/* Cards stack */}
      <div className="space-y-3 pt-4">
        {previewCards.map((card, i) => {
          const isActive = i === active;
          return (
            <div
              key={i}
              className="bg-white border rounded-2xl p-4 transition-all duration-500"
              style={{
                borderColor: isActive ? "rgba(107,78,255,0.35)" : "#E2E4EA",
                boxShadow: isActive
                  ? "0 0 0 1px rgba(107,78,255,0.2), 0 8px 32px rgba(107,78,255,0.12)"
                  : "0 1px 6px rgba(0,0,0,0.04)",
                transform: isActive ? "translateY(-2px) scale(1.01)" : "none",
              }}
            >
              <div className="flex items-start gap-3">
                <div className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 ${card.iconBg}`}>
                  <card.icon className="w-4.5 h-4.5" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className={`text-xs font-bold px-2 py-0.5 rounded ${card.tagColor}`}>{card.tag}</span>
                    {isActive && (
                      <span className="flex items-center gap-1 text-xs font-medium text-emerald-600">
                        <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
                        Live
                      </span>
                    )}
                  </div>
                  <p className="text-sm font-semibold text-[#111827] leading-tight">{card.title}</p>
                  <p className="text-xs text-[#9CA3AF] mt-0.5">{card.sub}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Progress bar */}
      <div className="mt-4 flex gap-2">
        {previewCards.map((_, i) => (
          <div key={i} className="h-1 flex-1 rounded-full bg-[#E2E4EA] overflow-hidden">
            <div
              className="h-full bg-[#6B4EFF] rounded-full transition-all duration-300"
              style={{ width: i === active ? "100%" : "0%", transition: i === active ? "width 2.8s linear" : "none" }}
            />
          </div>
        ))}
      </div>
      <p className="text-xs text-[#9CA3AF] text-center mt-2">Assets generating from one brief</p>
    </div>
  );
}

/* ─────────────────────────────────────────
   Company logos (SVG wordmarks using text)
───────────────────────────────────────── */
const logos = ["ACME Corp", "GlobalTech", "Nexus Systems", "Zenith Data", "Meridian Group", "CoreBridge"];

/* ─────────────────────────────────────────
   How it works
───────────────────────────────────────── */
const howItWorks = [
  {
    step: "01",
    icon: Target,
    title: "Plan",
    desc: "Define campaign goal, audience, and message. AIDA gives you a structured brief to start with.",
    accent: "from-violet-50 to-[#F5F6FA]",
    iconBg: "bg-[#EEE9FF] text-[#6B4EFF]",
  },
  {
    step: "02",
    icon: Zap,
    title: "Build",
    desc: "AI generates assets across every channel — images, emails, brochures, ads, and more.",
    accent: "from-sky-50 to-[#F5F6FA]",
    iconBg: "bg-sky-50 text-sky-500",
  },
  {
    step: "03",
    icon: BarChart3,
    title: "Measure",
    desc: "Track performance, see what drove results, and improve your next campaign with AIDA Insights.",
    accent: "from-emerald-50 to-[#F5F6FA]",
    iconBg: "bg-emerald-50 text-emerald-500",
  },
];

/* ─────────────────────────────────────────
   Recent campaigns
───────────────────────────────────────── */
const recentCampaigns = [
  { tag: "IMAGE", tagColor: "text-[#6B4EFF] bg-[#EEE9FF]", name: "Product Launch — Social Image", assets: "4 assets generated", time: "2 min ago", icon: Image, iconBg: "bg-violet-50 text-violet-400" },
  { tag: "CAMPAIGN", tagColor: "text-sky-600 bg-sky-50", name: "Global Summit 2025", assets: "12 assets generated", time: "1 hr ago", icon: Layers, iconBg: "bg-sky-50 text-sky-400" },
  { tag: "BROCHURE", tagColor: "text-emerald-600 bg-emerald-50", name: "AI Healthcare Report", assets: "3 assets generated", time: "3 hr ago", icon: Bookmark, iconBg: "bg-emerald-50 text-emerald-400" },
];

/* ─────────────────────────────────────────
   Content types
───────────────────────────────────────── */
const contentTypes = [
  { label: "Video", icon: Video },
  { label: "Social Media Images", icon: Image },
  { label: "Blog Posts", icon: PenLine },
  { label: "Email Sequences", icon: Mail },
  { label: "Search Ads", icon: Search },
  { label: "Landing Pages", icon: Globe },
  { label: "SEO Content", icon: TrendingUp },
  { label: "Brochures", icon: Bookmark },
  { label: "Reports", icon: FileText },
  { label: "Campaign Playbook", icon: Megaphone },
  { label: "Event Playbook", icon: CalendarDays },
  { label: "Website", icon: Globe },
  { label: "ABM", icon: Crosshair },
  { label: "AEO / GEO", icon: Compass },
  { label: "MDF", icon: DollarSign },
];

/* ─────────────────────────────────────────
   Main Component
───────────────────────────────────────── */
export default function Landing() {
  const [heroMounted, setHeroMounted] = useState(false);
  const trustedRef = useInView();
  const howRef = useInView();
  const campaignsRef = useInView();
  const contentRef = useInView();
  const ctaRef = useInView();

  useEffect(() => { setTimeout(() => setHeroMounted(true), 80); }, []);

  return (
    <div className="min-h-screen bg-[#F5F6FA]">
      <Navbar />

      {/* ── SECTION 1: HERO ── */}
      <section className="relative overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: "linear-gradient(135deg, #ffffff 0%, #f7f5ff 40%, #eff6ff 100%)" }}
        />
        <div
          className="absolute right-0 top-0 w-96 h-96 rounded-full pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(107,78,255,0.1) 0%, transparent 70%)", filter: "blur(40px)" }}
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
            {/* Left */}
            <div className={`transition-all duration-700 ${heroMounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
              <div className="inline-flex items-center gap-2 bg-[#EEE9FF] text-[#6B4EFF] text-xs font-semibold px-3 py-1.5 rounded-full mb-6">
                <Sparkles className="w-3 h-3" />
                AI-Powered Enterprise Marketing
              </div>
              <h1 className="text-5xl lg:text-6xl font-bold text-[#111827] leading-[1.1] tracking-tight">
                One Strategic Brief.
                <br />
                <span className="text-[#6B4EFF]">Infinite Campaign</span>
                <br />
                Assets.
              </h1>
              <p className="mt-6 text-lg text-[#6B7280] leading-relaxed max-w-xl">
                Transform one campaign brief into a full suite of AI-generated marketing assets instantly.
              </p>

              <div className="mt-10 flex flex-wrap gap-4">
                <Link
                  href="/dashboard"
                  data-testid="hero-open-command-center"
                  className="group inline-flex items-center gap-2 bg-[#6B4EFF] text-white px-7 py-3.5 rounded-xl font-semibold text-base hover:bg-[#5a3de8] transition-all duration-200 hover:shadow-[0_8px_24px_rgba(107,78,255,0.35)] hover:scale-[1.02]"
                >
                  Open AIDA Command Center
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </Link>
                <Link
                  href="/platform"
                  data-testid="hero-request-demo"
                  className="inline-flex items-center gap-2 bg-white border border-[#E2E4EA] text-[#374151] px-7 py-3.5 rounded-xl font-semibold text-base hover:border-[#6B4EFF]/40 hover:text-[#6B4EFF] transition-all duration-200 hover:shadow-sm"
                >
                  Request Demo
                </Link>
              </div>

              {/* Stats */}
              <div className="mt-12 flex gap-8">
                {[
                  { value: "3×", label: "Faster content creation" },
                  { value: "10+", label: "Content formats" },
                  { value: "60%", label: "Better ROI visibility" },
                ].map((s) => (
                  <div key={s.label}>
                    <div className="text-2xl font-bold text-[#6B4EFF]">{s.value}</div>
                    <div className="text-xs text-[#9CA3AF] mt-0.5">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right */}
            <div
              className={`transition-all duration-700 delay-200 ${heroMounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
            >
              <HeroPreview />
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 2: TRUSTED BY ── */}
      <section
        ref={trustedRef.ref as React.RefObject<HTMLElement>}
        className={`bg-white border-y border-[#E2E4EA] py-14 transition-all duration-700 ${trustedRef.visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs font-bold text-[#9CA3AF] uppercase tracking-widest mb-8">
            Trusted by Leading Enterprise Marketing Teams
          </p>
          <div className="flex flex-wrap justify-center items-center gap-x-10 gap-y-6">
            {logos.map((name) => (
              <div
                key={name}
                className="text-base font-bold text-[#C4C9D4] tracking-wide hover:text-[#9CA3AF] transition-colors duration-200 select-none cursor-default"
                style={{ filter: "grayscale(100%)" }}
              >
                {name}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 3: HOW IT WORKS ── */}
      <section
        ref={howRef.ref as React.RefObject<HTMLElement>}
        className={`py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 transition-all duration-700 ${howRef.visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
      >
        <div className="text-center mb-14">
          <span className="text-xs font-bold text-[#6B4EFF] uppercase tracking-widest">How It Works</span>
          <h2 className="text-4xl font-bold text-[#111827] mt-3 tracking-tight">Three Steps. Full Campaign.</h2>
          <p className="text-[#6B7280] mt-3 text-base">Everything you need from one brief.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {howItWorks.map((item, idx) => (
            <div
              key={item.step}
              className={`bg-gradient-to-br ${item.accent} border border-[#E2E4EA] rounded-2xl p-8 transition-all duration-300 hover:-translate-y-2 hover:shadow-lg hover:border-[#6B4EFF]/20 cursor-default`}
              style={{ transitionDelay: `${idx * 60}ms` }}
              data-testid={`how-step-${idx}`}
            >
              <div className="flex items-center gap-3 mb-5">
                <span className="text-xs font-bold text-[#6B4EFF] bg-[#EEE9FF] px-2.5 py-1 rounded-lg">{item.step}</span>
                <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${item.iconBg}`}>
                  <item.icon className="w-4.5 h-4.5" />
                </div>
              </div>
              <h3 className="text-2xl font-bold text-[#111827] mb-2">{item.title}</h3>
              <p className="text-[#6B7280] leading-relaxed text-sm">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── SECTION 4: RECENT CAMPAIGNS ── */}
      <section
        ref={campaignsRef.ref as React.RefObject<HTMLElement>}
        className={`bg-white border-y border-[#E2E4EA] py-24 transition-all duration-700 ${campaignsRef.visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-12">
            <div>
              <span className="text-xs font-bold text-[#6B4EFF] uppercase tracking-widest">Live on AIDA</span>
              <h2 className="text-4xl font-bold text-[#111827] mt-3 tracking-tight">Recent Campaigns</h2>
              <p className="text-[#6B7280] mt-2">AI-generated assets created in minutes.</p>
            </div>
            <Link href="/dashboard" className="hidden md:flex items-center gap-1.5 text-sm font-semibold text-[#6B4EFF] hover:underline" data-testid="recent-view-all">
              View all <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {recentCampaigns.map((campaign, idx) => (
              <div
                key={idx}
                className="border border-[#E2E4EA] rounded-2xl p-5 bg-[#FAFBFF] hover:shadow-md hover:-translate-y-1 hover:border-[#6B4EFF]/25 transition-all duration-250 cursor-pointer"
                data-testid={`campaign-preview-${idx}`}
              >
                <div className="flex items-center gap-2 mb-4">
                  <div className={`w-8 h-8 rounded-xl flex items-center justify-center ${campaign.iconBg}`}>
                    <campaign.icon className="w-4 h-4" />
                  </div>
                  <span className={`text-xs font-bold px-2 py-0.5 rounded ${campaign.tagColor}`}>{campaign.tag}</span>
                </div>
                <h4 className="text-sm font-semibold text-[#111827] mb-1.5">{campaign.name}</h4>
                <div className="flex items-center justify-between text-xs text-[#9CA3AF]">
                  <span>{campaign.assets}</span>
                  <span>{campaign.time}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 5: CONTENT TYPES ── */}
      <section
        ref={contentRef.ref as React.RefObject<HTMLElement>}
        className={`py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 transition-all duration-700 ${contentRef.visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
      >
        <div className="text-center mb-14">
          <span className="text-xs font-bold text-[#6B4EFF] uppercase tracking-widest">Content Formats</span>
          <h2 className="text-4xl font-bold text-[#111827] mt-3 tracking-tight">
            15+ Content Types From One Brief
          </h2>
          <p className="text-[#6B7280] mt-3 text-base">Every format your marketing team needs, generated instantly.</p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {contentTypes.map((type, idx) => (
            <div
              key={type.label}
              className="group bg-white border border-[#E2E4EA] rounded-2xl p-5 flex flex-col items-center gap-3 hover:border-[#6B4EFF]/40 hover:-translate-y-1 transition-all duration-200 cursor-default"
              style={{
                transitionDelay: `${idx * 30}ms`,
              }}
              data-testid={`content-type-${idx}`}
            >
              <div className="w-10 h-10 bg-[#EEE9FF] rounded-xl flex items-center justify-center group-hover:bg-[#6B4EFF] transition-colors duration-200">
                <type.icon className="w-5 h-5 text-[#6B4EFF] group-hover:text-white transition-colors duration-200" />
              </div>
              <span className="text-xs font-semibold text-[#374151] text-center leading-tight">{type.label}</span>
            </div>
          ))}
          {/* +more card */}
          <div className="bg-gradient-to-br from-[#EEE9FF] to-[#F5F6FA] border border-[#6B4EFF]/20 rounded-2xl p-5 flex flex-col items-center justify-center gap-2 cursor-default">
            <div className="w-10 h-10 bg-[#6B4EFF] rounded-xl flex items-center justify-center">
              <span className="text-white font-bold text-lg leading-none">+</span>
            </div>
            <span className="text-xs font-semibold text-[#6B4EFF] text-center">More Coming</span>
          </div>
        </div>
      </section>

      {/* ── SECTION 6: CTA ── */}
      <section
        ref={ctaRef.ref as React.RefObject<HTMLElement>}
        className={`py-6 px-4 transition-all duration-700 ${ctaRef.visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
      >
        <div
          className="relative max-w-5xl mx-auto rounded-3xl overflow-hidden py-20 px-8 text-center"
          style={{ background: "linear-gradient(135deg, #6B4EFF 0%, #8B6FFF 60%, #5B8DFF 100%)" }}
        >
          {/* Decorative circles */}
          <div className="absolute -top-16 -left-16 w-56 h-56 rounded-full bg-white/5" />
          <div className="absolute -bottom-12 -right-12 w-48 h-48 rounded-full bg-white/5" />
          <div className="absolute top-6 right-12 w-3 h-3 rounded-full bg-white/30 animate-ping" />

          <div className="relative">
            <div className="inline-flex items-center gap-2 bg-white/10 text-white/80 text-xs font-semibold px-3 py-1.5 rounded-full mb-6 border border-white/20">
              <Sparkles className="w-3 h-3" />
              Start Building Today
            </div>
            <h2 className="text-4xl lg:text-5xl font-bold text-white tracking-tight leading-tight">
              Ready to create your<br />first AI campaign?
            </h2>
            <p className="mt-4 text-white/70 text-lg">No credit card required. Start for free.</p>
            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <Link
                href="/dashboard"
                data-testid="cta-open-command-center"
                className="group inline-flex items-center gap-2 bg-white text-[#6B4EFF] px-8 py-3.5 rounded-xl font-bold text-base hover:bg-[#F5F6FA] transition-all duration-200 hover:shadow-xl hover:scale-[1.02]"
              >
                Open Command Center
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </Link>
              <Link
                href="/platform"
                data-testid="cta-request-demo"
                className="inline-flex items-center gap-2 bg-white/10 border border-white/25 text-white px-8 py-3.5 rounded-xl font-semibold text-base hover:bg-white/20 transition-all duration-200"
              >
                Request Demo
              </Link>
            </div>
          </div>
        </div>
      </section>

      <div className="py-10" />
      <Footer />
    </div>
  );
}
