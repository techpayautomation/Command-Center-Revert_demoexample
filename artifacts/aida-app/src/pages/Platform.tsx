import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Link } from "wouter";
import { ArrowRight, FileText, Database, Bot, Repeat2, Handshake, CheckCircle2 } from "lucide-react";

const pipeline = [
  {
    num: "01",
    icon: FileText,
    title: "Content Engine",
    desc: "AI-generated OEM campaign assets — briefs, creatives, playbooks — standardised for every partner.",
    color: "bg-emerald-50 text-[#1A7340] border-violet-200",
    numColor: "bg-[#1A7340] text-white",
  },
  {
    num: "02",
    icon: Database,
    title: "Data Engine",
    desc: "First-party and partner data unified into a single qualified audience layer for precision targeting.",
    color: "bg-sky-50 text-sky-600 border-sky-200",
    numColor: "bg-sky-500 text-white",
  },
  {
    num: "03",
    icon: Bot,
    title: "Bot Layer",
    desc: "AI-powered conversational bots qualify inbound leads and surface high-intent signals in real time.",
    color: "bg-emerald-50 text-emerald-600 border-emerald-200",
    numColor: "bg-emerald-500 text-white",
  },
  {
    num: "04",
    icon: Repeat2,
    title: "Nurture Engine",
    desc: "Multi-touch, automated nurture sequences that move MQLs to SQLs without manual intervention.",
    color: "bg-amber-50 text-amber-600 border-amber-200",
    numColor: "bg-amber-500 text-white",
  },
  {
    num: "05",
    icon: Handshake,
    title: "Partner Closure Platform",
    desc: "Deal registration, partner scorecards, and pipeline visibility from campaign launch to close.",
    color: "bg-pink-50 text-pink-600 border-pink-200",
    numColor: "bg-pink-500 text-white",
  },
];

const enables = [
  "Standardised OEM campaign execution across all partners",
  "Selected partner activation with co-branded assets",
  "Faster lead qualification via AI bot triage",
  "Better conversion through automated nurture sequences",
  "Full visibility from campaign spend to partner closure",
];

const roadmap = [
  { quarter: "Q1", label: "Content + Data Engine", desc: "Campaign briefs, asset generation, audience data layer" },
  { quarter: "Q2", label: "Bot Layer", desc: "AI chatbots deployed for lead qualification" },
  { quarter: "Q3", label: "Nurture Engine", desc: "Automated multi-touch nurture sequences live" },
  { quarter: "Q4", label: "Partner Closure Platform", desc: "Deal reg, partner scorecards, full-funnel reporting" },
];

export default function Platform() {
  return (
    <div className="min-h-screen bg-[#F5F6FA]">
      <Navbar />

      {/* Hero */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-10 text-center">
        <div className="inline-flex items-center gap-2 bg-[#E8F5EE] text-[#1A7340] text-xs font-semibold px-3 py-1.5 rounded-full mb-6">
          India Pilot · AI-Enabled · Outcome-Based
        </div>
        <h1 className="text-4xl md:text-5xl font-bold text-[#111827] leading-tight max-w-3xl mx-auto">
          The MaaS Growth Engine
        </h1>
        <p className="mt-5 text-lg text-[#6B7280] max-w-2xl mx-auto">
          A five-stage AI pipeline that turns OEM campaign briefs into partner-led opportunities — from content execution to closed deals.
        </p>

        {/* Stat strip */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          {[
            { stat: "3 OEMs", label: "Active in Phase 1" },
            { stat: "1 Campaign", label: "Per OEM to start" },
            { stat: "Partner Growth", label: "Program focus" },
          ].map((item) => (
            <div key={item.stat} className="bg-white border border-[#E2E4EA] rounded-lg px-6 py-4 shadow-sm text-center min-w-[150px]">
              <div className="text-xl font-bold text-[#1A7340]">{item.stat}</div>
              <div className="text-xs text-[#6B7280] mt-0.5">{item.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* 5-Stage Pipeline */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {/* Pipeline steps */}
          <div className="lg:col-span-2">
            <h2 className="text-xs font-bold text-[#1A7340] uppercase tracking-widest mb-6">5-Stage AI-Led Pipeline</h2>
            <div className="space-y-3">
              {pipeline.map((stage, idx) => (
                <div key={stage.num} className="flex items-start gap-4">
                  <div className="flex flex-col items-center flex-shrink-0">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-black flex-shrink-0 ${stage.numColor}`}>
                      {stage.num}
                    </div>
                    {idx < pipeline.length - 1 && (
                      <div className="w-px flex-1 bg-[#E2E4EA] mt-1" style={{ minHeight: 24 }} />
                    )}
                  </div>
                  <div className={`flex-1 border rounded-xl p-5 ${stage.color} mb-3`}>
                    <div className="flex items-center gap-3 mb-2">
                      <stage.icon className="w-5 h-5 flex-shrink-0" />
                      <span className="font-bold text-base text-[#111827]">{stage.title}</span>
                    </div>
                    <p className="text-sm text-[#6B7280] leading-relaxed">{stage.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-6 text-sm font-semibold text-[#6B7280] italic text-center">
              From campaign execution to partner-led opportunity creation.
            </p>
          </div>

          {/* What this enables */}
          <div className="bg-white border border-[#E2E4EA] rounded-2xl p-6 shadow-sm sticky top-6">
            <h3 className="text-sm font-bold text-[#111827] mb-1">What This Enables</h3>
            <p className="text-xs text-[#9CA3AF] mb-5">Five outcomes delivered by the MaaS pipeline</p>
            <ul className="space-y-3">
              {enables.map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-[#1A7340] flex items-center justify-center flex-shrink-0 mt-0.5">
                    <CheckCircle2 className="w-3 h-3 text-white" />
                  </div>
                  <span className="text-sm text-[#374151] leading-snug">{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 pt-5 border-t border-[#F0F1F5]">
              <Link
                href="/solutions"
                className="flex items-center gap-1.5 text-sm font-semibold text-[#1A7340] hover:underline"
              >
                See before/after outcomes <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Q1–Q4 Roadmap */}
      <section className="bg-white border-y border-[#E2E4EA] py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-2xl font-bold text-[#111827]">Quarterly Rollout Roadmap</h2>
            <p className="text-[#6B7280] mt-2 text-sm">Each quarter activates the next stage of the pipeline.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {roadmap.map((q, i) => (
              <div key={q.quarter} className="relative bg-[#F5F6FA] border border-[#E2E4EA] rounded-xl p-5 hover:border-[#1A7340]/40 hover:shadow-sm transition-all">
                <div className="inline-flex items-center gap-1.5 bg-[#1A7340] text-white text-xs font-bold px-2.5 py-1 rounded-lg mb-3">
                  {q.quarter}
                </div>
                <h3 className="text-sm font-bold text-[#111827] mb-1">{q.label}</h3>
                <p className="text-xs text-[#6B7280] leading-relaxed">{q.desc}</p>
                {i < roadmap.length - 1 && (
                  <div className="hidden lg:flex absolute -right-2 top-1/2 -translate-y-1/2 z-10 w-4 h-4 items-center justify-center">
                    <ArrowRight className="w-3.5 h-3.5 text-[#C4C9D4]" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#1A7340] py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white">See the MaaS Engine in action</h2>
          <p className="text-[#E8F5EE] mt-3">Book a session with our team to explore the India pilot program.</p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/signup" className="bg-white text-[#1A7340] font-semibold px-6 py-3 rounded-lg hover:bg-[#F5F6FA] transition-colors">
              Request Access
            </Link>
            <Link href="/resources" className="border border-white text-white font-semibold px-6 py-3 rounded-lg hover:bg-white/10 transition-colors">
              View Resources
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
