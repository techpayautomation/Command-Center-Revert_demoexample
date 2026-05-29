import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Link } from "wouter";
import { X, Check } from "lucide-react";

const problems = [
  {
    title: "No Standardised OEM Campaign Execution",
    pct: "68%",
    desc: "Each OEM runs campaigns differently — inconsistent briefs, assets, and timelines across partners.",
    color: "text-red-500",
    bg: "bg-red-50",
    border: "border-red-200",
    stage: "Content Engine",
  },
  {
    title: "Partner Activation is Scattered",
    pct: "55%",
    desc: "Partners receive raw assets they can't use. Co-branding is manual, slow, and rarely completed.",
    color: "text-amber-500",
    bg: "bg-amber-50",
    border: "border-amber-200",
    stage: "Content Engine",
  },
  {
    title: "Lead Qualification Bottleneck",
    pct: "70%",
    desc: "Inbound leads sit unqualified for days. Sales teams only see leads after momentum is lost.",
    color: "text-red-500",
    bg: "bg-red-50",
    border: "border-red-200",
    stage: "Bot Layer",
  },
  {
    title: "Poor MQL-to-SQL Conversion",
    pct: "60%",
    desc: "Without structured nurture, most MQLs go cold before reaching a partner's sales team.",
    color: "text-amber-500",
    bg: "bg-amber-50",
    border: "border-amber-200",
    stage: "Nurture Engine",
  },
  {
    title: "No Visibility from Campaign to Close",
    pct: "75%",
    desc: "OEMs can't track which campaign drove which deal. Revenue attribution is guesswork.",
    color: "text-red-500",
    bg: "bg-red-50",
    border: "border-red-200",
    stage: "Partner Closure",
  },
];

const without = [
  "OEM campaigns built separately for each partner",
  "No co-branded assets — partners create their own",
  "Leads manually routed, qualification takes days",
  "MQLs drop off with no nurture follow-through",
  "No link between campaign spend and deal revenue",
];

const withAida = [
  "Standardised OEM campaign execution across all partners",
  "Selected partner activation with co-branded assets ready to deploy",
  "Faster lead qualification via AI bot triage in under 90 seconds",
  "Better conversion through automated multi-touch nurture",
  "Full visibility from campaign launch to partner closure",
];

export default function Solutions() {
  return (
    <div className="min-h-screen bg-[#F5F6FA]">
      <Navbar />

      {/* Hero */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16 text-center">
        <div className="inline-flex items-center gap-2 bg-[#E8F5EE] text-[#1A7340] text-xs font-semibold px-3 py-1.5 rounded-full mb-6">
          OEM &amp; Partner Pain Points
        </div>
        <h1 className="text-4xl md:text-5xl font-bold text-[#111827] leading-tight max-w-3xl mx-auto">
          Why OEM Partner Marketing Breaks — and How MaaS Fixes It.
        </h1>
        <p className="mt-5 text-lg text-[#6B7280] max-w-2xl mx-auto leading-relaxed">
          Most OEM channel programs fail at execution — not strategy. AIDA's MaaS Growth Engine closes the gap between campaign intent and partner-driven revenue.
        </p>
      </section>

      {/* Problem Cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
          {problems.map((p) => (
            <div key={p.title} className={`bg-white border rounded-xl p-6 shadow-sm ${p.border}`}>
              <div className="flex items-center justify-between mb-3">
                <div className={`inline-block text-xs font-bold px-2 py-1 rounded ${p.bg} ${p.color}`}>
                  {p.pct} of programs affected
                </div>
                <span className="text-[10px] font-semibold text-[#9CA3AF] bg-[#F5F6FA] border border-[#E2E4EA] px-2 py-0.5 rounded">
                  {p.stage}
                </span>
              </div>
              <h3 className="text-base font-semibold text-[#111827] mb-2">{p.title}</h3>
              <p className="text-sm text-[#6B7280] leading-relaxed">{p.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Before / After */}
      <section className="bg-white border-y border-[#E2E4EA] py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-2xl font-bold text-[#111827]">What changes when OEMs use AIDA MaaS</h2>
            <p className="text-[#6B7280] mt-2 text-sm">Five outcomes across the full partner journey.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-[#F5F6FA] border border-[#E2E4EA] rounded-xl p-6">
              <h3 className="font-bold text-[#374151] mb-4 text-sm uppercase tracking-wide">Without MaaS</h3>
              <ul className="space-y-3">
                {without.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-red-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <X className="w-3 h-3 text-red-500" />
                    </div>
                    <span className="text-sm text-[#374151]">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-[#E8F5EE] border border-[#1A7340]/20 rounded-xl p-6">
              <h3 className="font-bold text-[#1A7340] mb-4 text-sm uppercase tracking-wide">With AIDA MaaS</h3>
              <ul className="space-y-3">
                {withAida.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-[#1A7340] flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Check className="w-3 h-3 text-white" />
                    </div>
                    <span className="text-sm text-[#374151]">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="bg-[#1A7340] py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white">Stop losing partner revenue. Start the MaaS program.</h2>
          <p className="text-[#E8F5EE] mt-3">3 OEM slots available in Phase 1. India pilot — now open.</p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/signup" className="bg-white text-[#1A7340] font-semibold px-6 py-3 rounded-lg hover:bg-[#F5F6FA] transition-colors">
              Request Access
            </Link>
            <Link href="/platform" className="border border-white text-white font-semibold px-6 py-3 rounded-lg hover:bg-white/10 transition-colors">
              See the Pipeline
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
