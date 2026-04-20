import { useState } from "react";
import { Link, useLocation } from "wouter";
import {
  LayoutDashboard, FileText, Image, BookOpen, BarChart3, Settings, ArrowRight, Paperclip, Plus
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

const quickTemplates = [
  "Product Launch",
  "Webinar Promo",
  "Social Image",
  "Email Sequence",
  "Brochure",
  "Ad Campaign",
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

export default function CommandCenter() {
  const [location] = useLocation();
  const [briefText, setBriefText] = useState("");
  const [activeChip, setActiveChip] = useState<string | null>(null);

  return (
    <div className="flex min-h-screen bg-[#F5F6FA]">
      {/* Narrow Icon Sidebar */}
      <aside className="w-16 bg-white border-r border-[#E2E4EA] flex flex-col items-center py-4 gap-1 fixed left-0 top-0 h-full z-40">
        <div className="mb-6 mt-1">
          <img src={logoPath} alt="AIDA" className="w-8 h-8 object-contain" />
        </div>
        {sidebarItems.map((item) => {
          const isActive = location === item.href || (item.href === "/dashboard" && location === "/dashboard");
          return (
            <Link
              key={item.href}
              href={item.href}
              title={item.label}
              data-testid={`sidebar-${item.label.toLowerCase()}`}
              className={`w-10 h-10 flex items-center justify-center rounded-lg transition-colors ${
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
          <div>
            <span className="text-sm font-semibold text-[#111827]">Command Center</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-[#EEE9FF] rounded-full flex items-center justify-center">
              <span className="text-xs font-bold text-[#6B4EFF]">S</span>
            </div>
            <span className="text-sm font-medium text-[#374151] hidden sm:block">Saji M.</span>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 p-6 lg:p-8">
          {/* Greeting */}
          <div className="mb-8">
            <h1 className="text-2xl font-bold text-[#111827]">Welcome Back, Saji</h1>
            <p className="text-[#6B7280] mt-1">What would you like to create today?</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left: Campaign Brief input */}
            <div className="lg:col-span-2 space-y-4">
              {/* Brief input panel */}
              <div className="bg-white border border-[#E2E4EA] rounded-lg shadow-sm overflow-hidden">
                <div className="p-5">
                  <p className="text-xs font-semibold text-[#6B7280] uppercase tracking-wide mb-3">Campaign Brief</p>
                  <textarea
                    value={briefText}
                    onChange={(e) => setBriefText(e.target.value)}
                    placeholder="Describe your campaign — what it's for, who it's targeting, and what you want to achieve."
                    className="w-full resize-none text-sm text-[#111827] placeholder:text-[#9CA3AF] bg-transparent outline-none leading-relaxed min-h-[140px]"
                    data-testid="input-campaign-brief"
                  />
                </div>
                <div className="px-5 pb-4 flex items-center justify-between">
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
                    className="w-9 h-9 bg-[#6B4EFF] text-white rounded-lg flex items-center justify-center hover:bg-[#5a3de8] transition-colors disabled:opacity-40"
                    disabled={!briefText.trim()}
                    data-testid="button-submit-brief"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Quick Start Templates */}
              <div>
                <p className="text-xs font-semibold text-[#9CA3AF] uppercase tracking-wide mb-3">Quick Start Templates</p>
                <div className="flex flex-wrap gap-2">
                  {quickTemplates.map((chip) => (
                    <button
                      key={chip}
                      onClick={() => setActiveChip(activeChip === chip ? null : chip)}
                      data-testid={`chip-${chip.toLowerCase().replace(/\s+/g, "-")}`}
                      className={`text-sm px-3 py-1.5 rounded-full border transition-colors font-medium ${
                        activeChip === chip
                          ? "bg-[#EEE9FF] text-[#6B4EFF] border-[#6B4EFF]/20"
                          : "bg-[#F3F4F6] text-[#374151] border-transparent hover:border-[#E2E4EA]"
                      }`}
                    >
                      {chip}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: Recent Campaigns */}
            <div className="space-y-4">
              <p className="text-xs font-semibold text-[#9CA3AF] uppercase tracking-wide">Recent Campaigns</p>
              {recentCampaigns.map((campaign, idx) => (
                <div
                  key={idx}
                  className="bg-white border border-[#E2E4EA] rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow cursor-pointer"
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
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
