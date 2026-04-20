import { useState } from "react";
import { Plus, Rocket, Mail, Image, Bookmark, FileText, MoreHorizontal } from "lucide-react";
import DashboardLayout from "@/components/DashboardLayout";

type Status = "Ready" | "Active" | "Draft";

const campaigns: {
  title: string;
  desc: string;
  badge: string;
  badgeIcon: typeof Rocket;
  status: Status;
  date: string;
}[] = [
  {
    title: "Product Launch — Social Image",
    desc: "Generate a high-quality visual for LinkedIn announcing our new enterprise security feature.",
    badge: "IMAGE",
    badgeIcon: Image,
    status: "Ready",
    date: "Apr 19",
  },
  {
    title: "AI Solutions Brochure",
    desc: "Create a 2-page brochure highlighting AIDA AI's key features for enterprise marketing teams.",
    badge: "BROCHURE",
    badgeIcon: Bookmark,
    status: "Ready",
    date: "Apr 18",
  },
  {
    title: "AI Summit Webinar Promo",
    desc: "Drive registrations for the upcoming Future of AI in Marketing webinar. Target: Marketing Directors.",
    badge: "EMAIL",
    badgeIcon: Mail,
    status: "Active",
    date: "Apr 15",
  },
  {
    title: "Q2 Account-Based Campaign",
    desc: "Personalised assets for top 20 enterprise accounts in EMEA region.",
    badge: "CAMPAIGN",
    badgeIcon: Rocket,
    status: "Draft",
    date: "Apr 12",
  },
  {
    title: "Partner Marketing Brief",
    desc: "Co-branded content for three strategic partners launching this quarter.",
    badge: "BROCHURE",
    badgeIcon: FileText,
    status: "Draft",
    date: "Apr 10",
  },
];

const statusStyles: Record<Status, string> = {
  Ready: "text-emerald-600 bg-emerald-50 border-emerald-200",
  Active: "text-[#6B4EFF] bg-[#EEE9FF] border-[#6B4EFF]/20",
  Draft: "text-[#9CA3AF] bg-[#F3F4F6] border-[#E2E4EA]",
};

const filterOptions: (Status | "All")[] = ["All", "Active", "Ready", "Draft"];

export default function CampaignsPage() {
  const [filter, setFilter] = useState<Status | "All">("All");

  const filtered = filter === "All" ? campaigns : campaigns.filter((c) => c.status === filter);

  return (
    <DashboardLayout title="Campaigns">
      <div className="px-6 lg:px-8 py-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-bold text-[#111827]">Recent Campaigns</h2>
            <p className="text-sm text-[#6B7280] mt-0.5">All your campaigns in one place.</p>
          </div>
          <button
            className="flex items-center gap-2 bg-[#6B4EFF] text-white text-sm font-semibold px-4 py-2.5 rounded-lg hover:bg-[#5a3de8] transition-all duration-150 hover:shadow-md hover:scale-[1.02]"
            data-testid="button-create-campaign"
          >
            <Plus className="w-4 h-4" />
            Create New Campaign
          </button>
        </div>

        {/* Filter tabs */}
        <div className="flex gap-2 mb-5">
          {filterOptions.map((opt) => (
            <button
              key={opt}
              onClick={() => setFilter(opt)}
              data-testid={`filter-${opt.toLowerCase()}`}
              className={`text-sm px-3 py-1.5 rounded-full font-medium transition-colors ${
                filter === opt
                  ? "bg-[#EEE9FF] text-[#6B4EFF]"
                  : "bg-white border border-[#E2E4EA] text-[#374151] hover:border-[#6B4EFF]/30"
              }`}
            >
              {opt}
            </button>
          ))}
        </div>

        {/* Campaign Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filtered.map((campaign, idx) => (
            <div
              key={idx}
              className="bg-white border border-[#E2E4EA] rounded-xl p-5 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
              data-testid={`campaign-card-${idx}`}
            >
              <div className="flex items-start justify-between gap-2 mb-3">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 bg-[#EEE9FF] rounded-lg flex items-center justify-center">
                    <campaign.badgeIcon className="w-3.5 h-3.5 text-[#6B4EFF]" />
                  </div>
                  <span className="text-xs font-bold text-[#6B4EFF] bg-[#EEE9FF] px-2 py-0.5 rounded">
                    {campaign.badge}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`text-xs font-semibold px-2 py-0.5 rounded border ${statusStyles[campaign.status]}`}>
                    {campaign.status}
                  </span>
                  <button className="text-[#9CA3AF] hover:text-[#374151] transition-colors">
                    <MoreHorizontal className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <h4 className="text-sm font-semibold text-[#111827] leading-snug mb-1.5">{campaign.title}</h4>
              <p className="text-xs text-[#6B7280] leading-relaxed mb-3">{campaign.desc}</p>
              <div className="flex items-center justify-between">
                <span className="text-xs text-[#9CA3AF]">{campaign.date}</span>
                <button className="text-xs text-[#6B4EFF] font-semibold hover:underline">View →</button>
              </div>
            </div>
          ))}

          {/* Empty state card */}
          <button
            className="bg-[#F5F6FA] border-2 border-dashed border-[#E2E4EA] rounded-xl p-5 flex flex-col items-center justify-center gap-2 hover:border-[#6B4EFF]/40 hover:bg-[#EEE9FF]/30 transition-all duration-200 min-h-[160px]"
            data-testid="button-new-campaign-card"
          >
            <div className="w-10 h-10 bg-[#EEE9FF] rounded-lg flex items-center justify-center">
              <Plus className="w-5 h-5 text-[#6B4EFF]" />
            </div>
            <span className="text-sm font-semibold text-[#6B4EFF]">New Campaign</span>
            <span className="text-xs text-[#9CA3AF]">Start a fresh brief</span>
          </button>
        </div>
      </div>
    </DashboardLayout>
  );
}
