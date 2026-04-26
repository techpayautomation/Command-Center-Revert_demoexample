interface Capability {
  id: string;
  emoji: string;
  title: string;
  projectName: string;
  description: string;
  gradient: string;
  glow: string;
  iframeURL: string;
  comingSoon?: boolean;
  external?: boolean;      // opens as a launch screen → new tab, not embedded iframe
}

const MAVIC_URL   = "https://app.mavic.ai/home/announcements/releases";
const SPROUTS_URL = "https://abm.sprouts.ai/login";
const GTM_URL     = "https://gtm.sprouts.ai/login";

const CAPABILITIES: Capability[] = [
  {
    id: "video",
    emoji: "🎬",
    title: "Video",
    projectName: "Video Campaign",
    description: "Explainers, customer stories, and promotional video content.",
    gradient: "linear-gradient(135deg, #7C83FD, #A5B4FC)",
    glow: "rgba(124,131,253,0.22)",
    iframeURL: MAVIC_URL,
  },
  {
    id: "social",
    emoji: "📱",
    title: "Social",
    projectName: "Social Campaign",
    description: "Social media campaigns across LinkedIn, X, and YouTube.",
    gradient: "linear-gradient(135deg, #5C7CFA, #91A7FF)",
    glow: "rgba(92,124,250,0.22)",
    iframeURL: MAVIC_URL,
  },
  {
    id: "content",
    emoji: "📄",
    title: "Content",
    projectName: "Content Campaign",
    description: "Blogs, brochures, articles, and thought leadership.",
    gradient: "linear-gradient(135deg, #38D9A9, #63E6BE)",
    glow: "rgba(56,217,169,0.22)",
    iframeURL: MAVIC_URL,
  },
  {
    id: "playbook",
    emoji: "📢",
    title: "Campaign Playbook",
    projectName: "Campaign Playbook",
    description: "Integrated multi-channel campaign workflows.",
    gradient: "linear-gradient(135deg, #F783AC, #FCC2D7)",
    glow: "rgba(247,131,172,0.22)",
    iframeURL: SPROUTS_URL,
    external: true,
  },
  {
    id: "event",
    emoji: "🎟",
    title: "Event Playbook",
    projectName: "Event Playbook",
    description: "Pre-event, live-event, and post-event campaign flows.",
    gradient: "linear-gradient(135deg, #20C997, #63E6BE)",
    glow: "rgba(32,201,151,0.22)",
    iframeURL: SPROUTS_URL,
    external: true,
  },
  {
    id: "abm",
    emoji: "🎯",
    title: "ABM",
    projectName: "ABM Campaign",
    description: "Account-based marketing campaign orchestration.",
    gradient: "linear-gradient(135deg, #FF922B, #FFC078)",
    glow: "rgba(255,146,43,0.22)",
    iframeURL: GTM_URL,
    external: true,
  },
  {
    id: "website",
    emoji: "🌐",
    title: "Website",
    projectName: "Website Campaign",
    description: "Landing pages, microsites, and digital experiences.",
    gradient: "linear-gradient(135deg, #4DABF7, #74C0FC)",
    glow: "rgba(77,171,247,0.22)",
    iframeURL: "",
    comingSoon: true,
  },
  {
    id: "aeo",
    emoji: "🔍",
    title: "AEO / GEO",
    projectName: "AEO / GEO Campaign",
    description: "Organic growth and search-based campaign workflows.",
    gradient: "linear-gradient(135deg, #40C057, #69DB7C)",
    glow: "rgba(64,192,87,0.22)",
    iframeURL: "",
    comingSoon: true,
  },
  {
    id: "mdf",
    emoji: "💰",
    title: "MDF",
    projectName: "MDF Campaign",
    description: "Channel marketing funds and partner campaign planning.",
    gradient: "linear-gradient(135deg, #9775FA, #B197FC)",
    glow: "rgba(151,117,250,0.22)",
    iframeURL: "",
    comingSoon: true,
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
      <div className="text-center mb-8">
        <h3 className="text-base font-bold text-[#111827]">Choose a Capability to Start</h3>
        <p className="text-xs text-[#6B7280] mt-1">Select the type of campaign or content you want to create.</p>
      </div>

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
      className="group relative flex flex-col items-start gap-2.5 p-4 text-left transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
      style={{
        background: capability.gradient,
        borderRadius: "18px",
        boxShadow: `0 6px 16px rgba(0,0,0,0.08)`,
        border: "none",
        opacity: capability.comingSoon ? 0.82 : 1,
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLButtonElement).style.boxShadow = `0 10px 24px ${capability.glow}, 0 6px 16px rgba(0,0,0,0.08)`;
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLButtonElement).style.boxShadow = `0 6px 16px rgba(0,0,0,0.08)`;
      }}
    >
      {capability.comingSoon && (
        <span className="absolute top-3 right-3 text-[9px] font-bold text-white/80 bg-white/20 px-1.5 py-0.5 rounded-full tracking-wide uppercase">
          Soon
        </span>
      )}
      <span className="text-2xl leading-none select-none">{capability.emoji}</span>
      <div>
        <p className="text-sm font-bold text-white leading-tight">{capability.title}</p>
        <p className="text-[11px] text-white/75 mt-1 leading-relaxed line-clamp-2">{capability.description}</p>
      </div>
    </button>
  );
}
