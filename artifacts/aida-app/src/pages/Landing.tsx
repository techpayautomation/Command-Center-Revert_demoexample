import { useEffect, useRef, useState } from "react";
import { Link } from "wouter";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  ArrowRight, Sparkles, FileText, Database, Bot, Repeat2, Handshake,
  BarChart3, Users, TrendingUp, Zap,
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
   Hero preview — pipeline stage cards
───────────────────────────────────────── */
const pipelineCards = [
  {
    tag: "CONTENT ENGINE",
    tagColor: "text-[#1A7340] bg-[#E8F5EE]",
    icon: FileText,
    iconBg: "bg-emerald-50 text-emerald-600",
    title: "OEM Campaign Assets Generated",
    sub: "3 briefs · 18 assets · brand-approved",
  },
  {
    tag: "BOT LAYER",
    tagColor: "text-emerald-600 bg-emerald-50",
    icon: Bot,
    iconBg: "bg-emerald-50 text-emerald-500",
    title: "47 Leads Qualified by AI",
    sub: "Response time < 90 seconds",
  },
  {
    tag: "PARTNER CLOSURE",
    tagColor: "text-amber-600 bg-amber-50",
    icon: Handshake,
    iconBg: "bg-amber-50 text-amber-500",
    title: "Pipeline Influenced: ₹2.4 Cr",
    sub: "Cisco · HPE · Dell — Q2 India",
  },
];

function HeroPreview() {
  const [active, setActive] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setActive((i) => (i + 1) % pipelineCards.length), 2800);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="relative w-full max-w-md mx-auto lg:mx-0">
      <div
        className="absolute -inset-8 rounded-3xl pointer-events-none"
        style={{ background: "radial-gradient(ellipse 80% 60% at 60% 40%, rgba(26,115,64,0.13) 0%, transparent 70%)" }}
      />
      <div className="absolute -top-3 -right-3 w-6 h-6 bg-[#1A7340] rounded-full opacity-30 animate-ping" />
      <div className="absolute -top-3 -right-3 w-6 h-6 bg-[#1A7340] rounded-full" style={{ boxShadow: "0 0 16px rgba(26,115,64,0.5)" }} />

      <div className="absolute -top-5 left-6 flex items-center gap-1.5 bg-white border border-[#E2E4EA] rounded-full px-3 py-1.5 shadow-md z-10">
        <span className="flex gap-0.5">
          {[0, 1, 2].map((d) => (
            <span key={d} className="w-1.5 h-1.5 bg-[#1A7340] rounded-full animate-bounce" style={{ animationDelay: `${d * 180}ms` }} />
          ))}
        </span>
        <span className="text-xs font-semibold text-[#1A7340]">MaaS Engine Active</span>
      </div>

      <div className="space-y-3 pt-4">
        {pipelineCards.map((card, i) => {
          const isActive = i === active;
          return (
            <div
              key={i}
              className="bg-white border rounded-2xl p-4 transition-all duration-500"
              style={{
                borderColor: isActive ? "rgba(26,115,64,0.35)" : "#E2E4EA",
                boxShadow: isActive
                  ? "0 0 0 1px rgba(26,115,64,0.2), 0 8px 32px rgba(26,115,64,0.12)"
                  : "0 1px 6px rgba(0,0,0,0.04)",
                transform: isActive ? "translateY(-2px) scale(1.01)" : "none",
              }}
            >
              <div className="flex items-start gap-3">
                <div className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 ${card.iconBg}`}>
                  <card.icon className="w-4 h-4" />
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

      <div className="mt-4 flex gap-2">
        {pipelineCards.map((_, i) => (
          <div key={i} className="h-1 flex-1 rounded-full bg-[#E2E4EA] overflow-hidden">
            <div
              className="h-full bg-[#1A7340] rounded-full transition-all duration-300"
              style={{ width: i === active ? "100%" : "0%", transition: i === active ? "width 2.8s linear" : "none" }}
            />
          </div>
        ))}
      </div>
      <p className="text-xs text-[#9CA3AF] text-center mt-2">End-to-end pipeline running live</p>
    </div>
  );
}

/* ─────────────────────────────────────────
   OEM logos
───────────────────────────────────────── */
const logos = ["Cisco", "HPE", "Dell Technologies", "AWS", "Lenovo", "Microsoft"];

/* ─────────────────────────────────────────
   5-stage pipeline overview
───────────────────────────────────────── */
const pipelineStages = [
  {
    step: "01",
    icon: FileText,
    title: "Content Engine",
    desc: "AI generates OEM-branded campaign assets standardised for every channel and partner.",
    accent: "from-violet-50 to-[#F5F6FA]",
    iconBg: "bg-[#E8F5EE] text-[#1A7340]",
  },
  {
    step: "02",
    icon: Database,
    title: "Data Engine",
    desc: "First-party and partner data unified into a qualified audience layer for precision targeting.",
    accent: "from-sky-50 to-[#F5F6FA]",
    iconBg: "bg-sky-50 text-sky-500",
  },
  {
    step: "03",
    icon: Bot,
    title: "Bot Layer",
    desc: "AI-powered bots qualify inbound leads and surface high-intent signals in real time.",
    accent: "from-emerald-50 to-[#F5F6FA]",
    iconBg: "bg-emerald-50 text-emerald-500",
  },
  {
    step: "04",
    icon: Repeat2,
    title: "Nurture Engine",
    desc: "Automated multi-touch sequences move MQLs to SQLs without manual handoffs.",
    accent: "from-amber-50 to-[#F5F6FA]",
    iconBg: "bg-amber-50 text-amber-500",
  },
  {
    step: "05",
    icon: Handshake,
    title: "Partner Closure",
    desc: "Deal registration and pipeline visibility from campaign launch to partner-led close.",
    accent: "from-pink-50 to-[#F5F6FA]",
    iconBg: "bg-pink-50 text-pink-500",
  },
];

/* ─────────────────────────────────────────
   Outcome metrics
───────────────────────────────────────── */
const outcomes = [
  { icon: Users, label: "Partner Activation Rate", value: "74%", change: "+22% vs prev quarter" },
  { icon: BarChart3, label: "MQL → SQL Conversion", value: "38%", change: "Industry avg: 13%" },
  { icon: TrendingUp, label: "Pipeline Influenced", value: "₹2.4 Cr", change: "Phase 1 · 3 OEMs" },
  { icon: Zap, label: "Campaign-to-Closure", value: "31 days", change: "↓ 19 days faster" },
];

/* ─────────────────────────────────────────
   Main Component
───────────────────────────────────────── */
export default function Landing() {
  const [heroMounted, setHeroMounted] = useState(false);
  const trustedRef = useInView();
  const pipelineRef = useInView();
  const outcomesRef = useInView();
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
          style={{ background: "radial-gradient(circle, rgba(26,115,64,0.1) 0%, transparent 70%)", filter: "blur(40px)" }}
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
            {/* Left */}
            <div className={`transition-all duration-700 ${heroMounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
              <div className="inline-flex items-center gap-2 bg-[#E8F5EE] text-[#1A7340] text-xs font-semibold px-3 py-1.5 rounded-full mb-6">
                <Sparkles className="w-3 h-3" />
                India Pilot · AI-Enabled · Outcome-Based
              </div>
              <h1 className="text-5xl lg:text-6xl font-bold text-[#111827] leading-[1.1] tracking-tight">
                AI-Enabled
                <br />
                <span className="text-[#1A7340]">Marketing Infrastructure</span>
                <br />
                for OEMs &amp; Partners.
              </h1>
              <p className="mt-6 text-lg text-[#6B7280] leading-relaxed max-w-xl">
                AIDA's MaaS Growth Engine turns OEM campaign briefs into partner-led pipeline — from content execution to deal closure, all in one AI-driven platform.
              </p>

              <div className="mt-10 flex flex-wrap gap-4">
                <Link
                  href="/dashboard"
                  data-testid="hero-open-command-center"
                  className="group inline-flex items-center gap-2 bg-[#1A7340] text-white px-7 py-3.5 rounded-xl font-semibold text-base hover:bg-[#155E35] transition-all duration-200 hover:shadow-[0_8px_24px_rgba(26,115,64,0.35)] hover:scale-[1.02]"
                >
                  Open AIDA Command Center
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </Link>
                <Link
                  href="/platform"
                  data-testid="hero-request-demo"
                  className="inline-flex items-center gap-2 bg-white border border-[#E2E4EA] text-[#374151] px-7 py-3.5 rounded-xl font-semibold text-base hover:border-[#1A7340]/40 hover:text-[#1A7340] transition-all duration-200 hover:shadow-sm"
                >
                  See the Pipeline
                </Link>
              </div>

              {/* Stats */}
              <div className="mt-12 flex gap-8">
                {[
                  { value: "3 OEMs", label: "Active in Phase 1" },
                  { value: "1 Campaign", label: "Per OEM to start" },
                  { value: "Partner-Led", label: "Growth Program" },
                ].map((s) => (
                  <div key={s.label}>
                    <div className="text-xl font-bold text-[#1A7340]">{s.value}</div>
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

      {/* ── SECTION 2: OEM LOGOS ── */}
      <section
        ref={trustedRef.ref as React.RefObject<HTMLElement>}
        className={`bg-white border-y border-[#E2E4EA] py-14 transition-all duration-700 ${trustedRef.visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs font-bold text-[#9CA3AF] uppercase tracking-widest mb-8">
            OEM Partners in the MaaS Growth Program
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

      {/* ── SECTION 3: 5-STAGE PIPELINE ── */}
      <section
        ref={pipelineRef.ref as React.RefObject<HTMLElement>}
        className={`py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 transition-all duration-700 ${pipelineRef.visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
      >
        <div className="text-center mb-14">
          <span className="text-xs font-bold text-[#1A7340] uppercase tracking-widest">How It Works</span>
          <h2 className="text-4xl font-bold text-[#111827] mt-3 tracking-tight">Five Stages. Full Pipeline.</h2>
          <p className="text-[#6B7280] mt-3 text-base">Every stage connects to the next — from brief to closed deal.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {pipelineStages.map((item, idx) => (
            <div
              key={item.step}
              className={`bg-gradient-to-br ${item.accent} border border-[#E2E4EA] rounded-2xl p-6 transition-all duration-300 hover:-translate-y-2 hover:shadow-lg hover:border-[#1A7340]/20 cursor-default`}
              style={{ transitionDelay: `${idx * 60}ms` }}
              data-testid={`pipeline-step-${idx}`}
            >
              <div className="flex items-center gap-2 mb-4">
                <span className="text-xs font-bold text-[#1A7340] bg-[#E8F5EE] px-2 py-1 rounded-lg">{item.step}</span>
                <div className={`w-8 h-8 rounded-xl flex items-center justify-center ${item.iconBg}`}>
                  <item.icon className="w-4 h-4" />
                </div>
              </div>
              <h3 className="text-base font-bold text-[#111827] mb-2">{item.title}</h3>
              <p className="text-[#6B7280] leading-relaxed text-xs">{item.desc}</p>
            </div>
          ))}
        </div>
        <p className="text-center text-sm text-[#9CA3AF] mt-6 italic">
          From campaign execution to partner-led opportunity creation.
        </p>
      </section>

      {/* ── SECTION 4: OUTCOME METRICS ── */}
      <section
        ref={outcomesRef.ref as React.RefObject<HTMLElement>}
        className={`bg-white border-y border-[#E2E4EA] py-24 transition-all duration-700 ${outcomesRef.visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-xs font-bold text-[#1A7340] uppercase tracking-widest">MaaS Outcomes</span>
            <h2 className="text-4xl font-bold text-[#111827] mt-3 tracking-tight">Metrics That Matter to OEMs</h2>
            <p className="text-[#6B7280] mt-3">Real results from the India pilot program.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {outcomes.map((o, idx) => (
              <div
                key={o.label}
                className="border border-[#E2E4EA] rounded-2xl p-6 bg-[#FAFBFF] hover:shadow-md hover:-translate-y-1 hover:border-[#1A7340]/25 transition-all duration-250"
                data-testid={`outcome-${idx}`}
              >
                <div className="w-10 h-10 bg-[#E8F5EE] rounded-xl flex items-center justify-center mb-4">
                  <o.icon className="w-5 h-5 text-[#1A7340]" />
                </div>
                <div className="text-2xl font-black text-[#111827] mb-1">{o.value}</div>
                <div className="text-sm font-semibold text-[#374151] mb-1">{o.label}</div>
                <div className="text-xs text-[#9CA3AF]">{o.change}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 5: CTA ── */}
      <section
        ref={ctaRef.ref as React.RefObject<HTMLElement>}
        className={`py-6 px-4 transition-all duration-700 ${ctaRef.visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
      >
        <div
          className="relative max-w-5xl mx-auto rounded-3xl overflow-hidden py-20 px-8 text-center"
          style={{ background: "linear-gradient(135deg, #1A7340 0%, #8B6FFF 60%, #5B8DFF 100%)" }}
        >
          <div className="absolute -top-16 -left-16 w-56 h-56 rounded-full bg-white/5" />
          <div className="absolute -bottom-12 -right-12 w-48 h-48 rounded-full bg-white/5" />
          <div className="absolute top-6 right-12 w-3 h-3 rounded-full bg-white/30 animate-ping" />

          <div className="relative">
            <div className="inline-flex items-center gap-2 bg-white/10 text-white/80 text-xs font-semibold px-3 py-1.5 rounded-full mb-6 border border-white/20">
              <Sparkles className="w-3 h-3" />
              India Pilot — Now Open
            </div>
            <h2 className="text-4xl lg:text-5xl font-bold text-white tracking-tight leading-tight">
              Ready to launch your<br />first OEM campaign?
            </h2>
            <p className="mt-4 text-white/70 text-lg">3 OEM slots available in Phase 1. Partner-led. Outcome-based.</p>
            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <Link
                href="/dashboard"
                data-testid="cta-open-command-center"
                className="group inline-flex items-center gap-2 bg-white text-[#1A7340] px-8 py-3.5 rounded-xl font-bold text-base hover:bg-[#F5F6FA] transition-all duration-200 hover:shadow-xl hover:scale-[1.02]"
              >
                Open Command Center
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </Link>
              <Link
                href="/platform"
                data-testid="cta-request-demo"
                className="inline-flex items-center gap-2 bg-white/10 border border-white/25 text-white px-8 py-3.5 rounded-xl font-semibold text-base hover:bg-white/20 transition-all duration-200"
              >
                See the Pipeline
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
