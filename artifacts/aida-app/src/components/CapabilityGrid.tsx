interface Capability {
  id: string;
  emoji: string;
  title: string;
  projectName: string;
  description: string;
  gradient: string;
  glow: string;
  border: string;
  iframeURL: string;
}

const IFRAME_URL = "https://app.mavic.ai/home/announcements/releases";

const CAPABILITIES: Capability[] = [
  {
    id: "video",
    emoji: "🎬",
    title: "Video",
    projectName: "Video Campaign",
    description: "Explainers, customer stories, and promotional video content.",
    gradient: "linear-gradient(135deg, #6C63FF 0%, #8E87FF 100%)",
    glow: "rgba(108,99,255,0.30)",
    border: "rgba(108,99,255,0.20)",
    iframeURL: IFRAME_URL,
  },
  {
    id: "social",
    emoji: "📱",
    title: "Social",
    projectName: "Social Campaign",
    description: "Social media campaigns across LinkedIn, X, and YouTube.",
    gradient: "linear-gradient(135deg, #4C6EF5 0%, #748FFC 100%)",
    glow: "rgba(76,110,245,0.30)",
    border: "rgba(76,110,245,0.20)",
    iframeURL: IFRAME_URL,
  },
  {
    id: "content",
    emoji: "📄",
    title: "Content",
    projectName: "Content Campaign",
    description: "Blogs, brochures, articles, and thought leadership.",
    gradient: "linear-gradient(135deg, #0CA678 0%, #38D9A9 100%)",
    glow: "rgba(12,166,120,0.30)",
    border: "rgba(12,166,120,0.20)",
    iframeURL: IFRAME_URL,
  },
  {
    id: "playbook",
    emoji: "📢",
    title: "Campaign Playbook",
    projectName: "Campaign Playbook",
    description: "Integrated multi-channel campaign workflows.",
    gradient: "linear-gradient(135deg, #F06595 0%, #FAA2C1 100%)",
    glow: "rgba(240,101,149,0.30)",
    border: "rgba(240,101,149,0.20)",
    iframeURL: IFRAME_URL,
  },
  {
    id: "event",
    emoji: "🎟",
    title: "Event Playbook",
    projectName: "Event Playbook",
    description: "Pre-event, live-event, and post-event campaign flows.",
    gradient: "linear-gradient(135deg, #12B886 0%, #63E6BE 100%)",
    glow: "rgba(18,184,134,0.30)",
    border: "rgba(18,184,134,0.20)",
    iframeURL: IFRAME_URL,
  },
  {
    id: "website",
    emoji: "🌐",
    title: "Website",
    projectName: "Website Campaign",
    description: "Landing pages, microsites, and digital experiences.",
    gradient: "linear-gradient(135deg, #339AF0 0%, #74C0FC 100%)",
    glow: "rgba(51,154,240,0.30)",
    border: "rgba(51,154,240,0.20)",
    iframeURL: IFRAME_URL,
  },
  {
    id: "abm",
    emoji: "🎯",
    title: "ABM",
    projectName: "ABM Campaign",
    description: "Account-based marketing campaign orchestration.",
    gradient: "linear-gradient(135deg, #E8590C 0%, #FFA94D 100%)",
    glow: "rgba(232,89,12,0.30)",
    border: "rgba(232,89,12,0.20)",
    iframeURL: IFRAME_URL,
  },
  {
    id: "aeo",
    emoji: "🔍",
    title: "AEO / GEO",
    projectName: "AEO / GEO Campaign",
    description: "Organic growth and search-based campaign workflows.",
    gradient: "linear-gradient(135deg, #2F9E44 0%, #69DB7C 100%)",
    glow: "rgba(47,158,68,0.30)",
    border: "rgba(47,158,68,0.20)",
    iframeURL: IFRAME_URL,
  },
  {
    id: "mdf",
    emoji: "💰",
    title: "MDF",
    projectName: "MDF Campaign",
    description: "Channel marketing funds and partner campaign planning.",
    gradient: "linear-gradient(135deg, #7950F2 0%, #B197FC 100%)",
    glow: "rgba(121,80,242,0.30)",
    border: "rgba(121,80,242,0.20)",
    iframeURL: IFRAME_URL,
  },
];

interface Props {
  onSelect: (capability: Capability) => void;
}

export { CAPABILITIES };
export type { Capability };

export default function CapabilityGrid({ onSelect }: Props) {
  return (
    <div className="flex flex-col items-center justify-start h-full overflow-y-auto px-4 py-8">
      {/* Header */}
      <div className="text-center mb-8">
        <h3 className="text-base font-bold text-[#111827]">Choose a Capability to Start</h3>
        <p className="text-xs text-[#6B7280] mt-1">Select the type of campaign or content you want to create.</p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 w-full max-w-2xl">
        {CAPABILITIES.map((cap) => (
          <CapabilityBlock key={cap.id} capability={cap} onClick={() => onSelect(cap)} />
        ))}
      </div>
    </div>
  );
}

function CapabilityBlock({ capability, onClick }: { capability: Capability; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="group flex flex-col items-start gap-2.5 p-4 text-left transition-all duration-200 hover:scale-[1.03] active:scale-[0.98]"
      style={{
        background: capability.gradient,
        border: `1px solid ${capability.border}`,
        borderRadius: "16px",
        boxShadow: `0 2px 10px ${capability.glow}`,
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLButtonElement).style.boxShadow = `0 6px 20px ${capability.glow}`;
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLButtonElement).style.boxShadow = `0 2px 10px ${capability.glow}`;
      }}
    >
      <span className="text-2xl leading-none select-none">{capability.emoji}</span>
      <div>
        <p className="text-sm font-bold text-white leading-tight">{capability.title}</p>
        <p className="text-[11px] text-white/70 mt-1 leading-relaxed line-clamp-2">{capability.description}</p>
      </div>
    </button>
  );
}
