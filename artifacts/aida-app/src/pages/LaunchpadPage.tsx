import { Link } from "wouter";
import {
  Sparkles, Zap, UserPlus, TrendingUp, Building2,
  Mail, Briefcase, BarChart3, Phone, ArrowRight,
  LayoutGrid, Target, Layers,
} from "lucide-react";
import DashboardLayout from "@/components/DashboardLayout";
import { useBrand } from "@/context/BrandContext";

interface ActionCard {
  href: string;
  icon: React.FC<{ className?: string }>;
  iconBg: string;
  iconColor: string;
  label: string;
  description: string;
  tag: string;
  tagColor: string;
  cta: string;
}

const ACTIONS: ActionCard[] = [
  {
    href: "/brand-lab",
    icon: Sparkles,
    iconBg: "bg-violet-50",
    iconColor: "text-violet-600",
    label: "Create a Brand",
    description: "Set up brand guidelines, tone of voice, and visual identity for an OEM or campaign.",
    tag: "Brand Lab",
    tagColor: "text-violet-600 bg-violet-50 border-violet-200",
    cta: "Open Brand Lab",
  },
  {
    href: "/campaign-builder",
    icon: Zap,
    iconBg: "bg-emerald-50",
    iconColor: "text-emerald-600",
    label: "Build a Campaign",
    description: "Launch a new OEM-aligned marketing campaign across channels in 5 guided steps.",
    tag: "Nurture Engine",
    tagColor: "text-emerald-600 bg-emerald-50 border-emerald-200",
    cta: "Start Campaign",
  },
  {
    href: "/plan/acquisition",
    icon: UserPlus,
    iconBg: "bg-sky-50",
    iconColor: "text-sky-600",
    label: "New Acquisition",
    description: "Identify and target net-new enterprise accounts for pipeline growth.",
    tag: "Data Engine",
    tagColor: "text-sky-600 bg-sky-50 border-sky-200",
    cta: "Find Prospects",
  },
  {
    href: "/plan/opportunities",
    icon: TrendingUp,
    iconBg: "bg-amber-50",
    iconColor: "text-amber-600",
    label: "Cross-sell / Up-sell",
    description: "Discover whitespace opportunities in your existing enterprise account base.",
    tag: "Data Engine",
    tagColor: "text-amber-600 bg-amber-50 border-amber-200",
    cta: "View Whitespace",
  },
  {
    href: "/accounts",
    icon: Building2,
    iconBg: "bg-indigo-50",
    iconColor: "text-indigo-600",
    label: "Enterprise Accounts",
    description: "Explore AI-enriched buying signals, contacts, and intent data for key accounts.",
    tag: "Account Intelligence",
    tagColor: "text-indigo-600 bg-indigo-50 border-indigo-200",
    cta: "View Accounts",
  },
  {
    href: "/nurture",
    icon: Mail,
    iconBg: "bg-pink-50",
    iconColor: "text-pink-600",
    label: "Nurture Sequences",
    description: "Build and activate automated nurture journeys to move leads through the funnel.",
    tag: "Nurture Engine",
    tagColor: "text-pink-600 bg-pink-50 border-pink-200",
    cta: "Build Sequence",
  },
  {
    href: "/deals",
    icon: Briefcase,
    iconBg: "bg-teal-50",
    iconColor: "text-teal-600",
    label: "Deal Registration",
    description: "Register and track partner-led deals through to closure with full pipeline visibility.",
    tag: "Partner Closure",
    tagColor: "text-teal-600 bg-teal-50 border-teal-200",
    cta: "Register Deal",
  },
  {
    href: "/campaigns",
    icon: BarChart3,
    iconBg: "bg-orange-50",
    iconColor: "text-orange-600",
    label: "Campaign Reports",
    description: "Track live campaign performance, MQL→SQL rates, and pipeline influenced.",
    tag: "Analytics",
    tagColor: "text-orange-600 bg-orange-50 border-orange-200",
    cta: "View Reports",
  },
  {
    href: "/calls",
    icon: Phone,
    iconBg: "bg-rose-50",
    iconColor: "text-rose-600",
    label: "Bot Layer",
    description: "Configure AI-driven conversation flows for lead qualification and inbound routing.",
    tag: "Bot Layer",
    tagColor: "text-rose-600 bg-rose-50 border-rose-200",
    cta: "Configure Bot",
  },
];

const STAGES = [
  { label: "Brand & Content", icon: Layers,      color: "text-violet-600",  bg: "bg-violet-50",  border: "border-violet-200" },
  { label: "Data & Prospecting", icon: Target,   color: "text-sky-600",     bg: "bg-sky-50",     border: "border-sky-200"    },
  { label: "Engage & Close", icon: LayoutGrid,   color: "text-emerald-600", bg: "bg-emerald-50", border: "border-emerald-200" },
];

export default function LaunchpadPage() {
  const { activeBrand } = useBrand();

  return (
    <DashboardLayout title="Command Center">
      <div className="px-6 lg:px-8 py-8 max-w-6xl mx-auto">

        {/* ── Hero header ── */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-9 h-9 rounded-xl bg-[#E8F5EE] flex items-center justify-center">
              <LayoutGrid className="w-4.5 h-4.5 text-[#1A7340]" />
            </div>
            <div>
              <h1 className="text-xl font-black text-[#111827] tracking-tight">
                {activeBrand ? `Welcome back, ${activeBrand.name}` : "AIDA Command Center"}
              </h1>
              <p className="text-xs text-[#9CA3AF] mt-0.5">
                {activeBrand
                  ? "Your MaaS Growth Engine — pick an action to get started."
                  : "Your AI-powered MaaS Growth Engine. What would you like to do?"}
              </p>
            </div>
          </div>

          {/* Pipeline stage strip */}
          <div className="flex items-center gap-3 mt-5">
            {STAGES.map((s, i) => (
              <div key={s.label} className="flex items-center gap-2">
                <div className={`flex items-center gap-2 text-xs font-semibold px-3 py-1.5 rounded-lg border ${s.bg} ${s.color} ${s.border}`}>
                  <s.icon className="w-3.5 h-3.5" />
                  {s.label}
                </div>
                {i < STAGES.length - 1 && (
                  <ArrowRight className="w-3.5 h-3.5 text-[#C4C9D4] flex-shrink-0" />
                )}
              </div>
            ))}
            <span className="ml-auto text-[11px] text-[#9CA3AF] font-medium">MaaS Growth Engine · Redington India</span>
          </div>
        </div>

        {/* ── No brand prompt ── */}
        {!activeBrand && (
          <div className="mb-6 bg-gradient-to-r from-violet-50 to-violet-100/60 border border-violet-200 rounded-2xl px-5 py-4 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-white border border-violet-200 flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-violet-600" />
              </div>
              <div>
                <p className="text-sm font-bold text-violet-900">Start by creating a brand</p>
                <p className="text-xs text-violet-600/80">Brand Lab sets up your OEM identity before you launch campaigns.</p>
              </div>
            </div>
            <Link
              href="/brand-lab"
              className="flex items-center gap-1.5 text-xs font-bold text-white bg-violet-600 hover:bg-violet-700 px-4 py-2 rounded-xl transition-all flex-shrink-0"
            >
              Open Brand Lab <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        )}

        {/* ── Action cards grid ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {ACTIONS.map((action) => {
            const Icon = action.icon;
            return (
              <Link
                key={action.href}
                href={action.href}
                className="group bg-white border border-[#E2E4EA] rounded-2xl p-5 flex flex-col gap-3 hover:border-[#1A7340]/40 hover:shadow-md transition-all duration-200 hover:-translate-y-0.5"
              >
                {/* Icon + tag row */}
                <div className="flex items-center justify-between">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${action.iconBg}`}>
                    <Icon className={`w-5 h-5 ${action.iconColor}`} />
                  </div>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${action.tagColor}`}>
                    {action.tag}
                  </span>
                </div>

                {/* Text */}
                <div className="flex-1">
                  <h3 className="text-sm font-bold text-[#111827] mb-1 group-hover:text-[#1A7340] transition-colors">
                    {action.label}
                  </h3>
                  <p className="text-xs text-[#6B7280] leading-relaxed">
                    {action.description}
                  </p>
                </div>

                {/* CTA */}
                <div className="flex items-center gap-1.5 text-xs font-semibold text-[#1A7340] group-hover:gap-2.5 transition-all">
                  {action.cta}
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </Link>
            );
          })}
        </div>

        {/* ── Bottom: MaaS overview link ── */}
        <div className="mt-8 border-t border-[#F0F1F5] pt-6 flex items-center justify-between">
          <span className="text-xs text-[#9CA3AF]">Want to see performance metrics and pipeline analytics?</span>
          <Link
            href="/maas-overview"
            className="flex items-center gap-1.5 text-xs font-semibold text-[#1A7340] hover:underline"
          >
            Open MaaS Overview <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

      </div>
    </DashboardLayout>
  );
}
