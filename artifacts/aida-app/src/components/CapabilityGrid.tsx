interface Capability {
  id: string;
  emoji: string;
  title: string;
  projectName: string;
  description: string;
  gradient: string;
  glow: string;
  border: string;
}

const CAPABILITIES: Capability[] = [
  {
    id: "video",
    emoji: "🎬",
    title: "Video",
    projectName: "Video Campaign",
    description: "Explainers, customer stories, and promotional video content.",
    gradient: "linear-gradient(135deg, #1a0533 0%, #3d1278 60%, #1a0533 100%)",
    glow: "rgba(107,78,255,0.55)",
    border: "rgba(107,78,255,0.25)",
  },
  {
    id: "social",
    emoji: "📱",
    title: "Social",
    projectName: "Social Campaign",
    description: "Social media campaigns across LinkedIn, X, and YouTube.",
    gradient: "linear-gradient(135deg, #0c1445 0%, #1e3a8a 60%, #0c1445 100%)",
    glow: "rgba(59,130,246,0.55)",
    border: "rgba(59,130,246,0.25)",
  },
  {
    id: "content",
    emoji: "📄",
    title: "Content",
    projectName: "Content Campaign",
    description: "Blogs, brochures, articles, and thought leadership.",
    gradient: "linear-gradient(135deg, #0f2027 0%, #2c5364 60%, #0f2027 100%)",
    glow: "rgba(20,184,166,0.55)",
    border: "rgba(20,184,166,0.25)",
  },
  {
    id: "playbook",
    emoji: "📢",
    title: "Campaign Playbook",
    projectName: "Campaign Playbook",
    description: "Integrated multi-channel campaign workflows.",
    gradient: "linear-gradient(135deg, #1f0510 0%, #7c1c4a 60%, #1f0510 100%)",
    glow: "rgba(219,39,119,0.55)",
    border: "rgba(219,39,119,0.25)",
  },
  {
    id: "event",
    emoji: "🎟",
    title: "Event Playbook",
    projectName: "Event Playbook",
    description: "Pre-event, live-event, and post-event campaign flows.",
    gradient: "linear-gradient(135deg, #052e16 0%, #166534 60%, #052e16 100%)",
    glow: "rgba(34,197,94,0.55)",
    border: "rgba(34,197,94,0.25)",
  },
  {
    id: "website",
    emoji: "🌐",
    title: "Website",
    projectName: "Website Campaign",
    description: "Landing pages, microsites, and digital experiences.",
    gradient: "linear-gradient(135deg, #0c1b4d 0%, #1e40af 60%, #0c1b4d 100%)",
    glow: "rgba(99,102,241,0.55)",
    border: "rgba(99,102,241,0.25)",
  },
  {
    id: "abm",
    emoji: "🎯",
    title: "ABM",
    projectName: "ABM Campaign",
    description: "Account-based marketing campaign orchestration.",
    gradient: "linear-gradient(135deg, #1c0a00 0%, #92400e 60%, #1c0a00 100%)",
    glow: "rgba(245,158,11,0.55)",
    border: "rgba(245,158,11,0.25)",
  },
  {
    id: "aeo",
    emoji: "🔍",
    title: "AEO / GEO",
    projectName: "AEO / GEO Campaign",
    description: "Organic growth and search-based campaign workflows.",
    gradient: "linear-gradient(135deg, #052e16 0%, #064e3b 60%, #052e16 100%)",
    glow: "rgba(16,185,129,0.55)",
    border: "rgba(16,185,129,0.25)",
  },
  {
    id: "mdf",
    emoji: "💰",
    title: "MDF",
    projectName: "MDF Campaign",
    description: "Channel marketing funds and partner campaign planning.",
    gradient: "linear-gradient(135deg, #1a0f2e 0%, #6b21a8 60%, #1a0f2e 100%)",
    glow: "rgba(168,85,247,0.55)",
    border: "rgba(168,85,247,0.25)",
  },
];

interface Props {
  onSelect: (capability: Capability) => void;
}

export { CAPABILITIES };
export type { Capability };

export default function CapabilityGrid({ onSelect }: Props) {
  return (
    <div className="flex flex-col items-center justify-start h-full overflow-y-auto px-2 py-6">
      {/* Header */}
      <div className="text-center mb-7">
        <h3 className="text-lg font-bold text-[#111827]">Choose a Capability to Start</h3>
        <p className="text-sm text-[#6B7280] mt-1">Select the type of campaign or content you want to create.</p>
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
      className="group relative flex flex-col items-start gap-2.5 p-4 rounded-2xl text-left transition-all duration-300 hover:scale-[1.03] active:scale-[0.98] overflow-hidden"
      style={{
        background: capability.gradient,
        border: `1px solid ${capability.border}`,
        boxShadow: `0 4px 20px rgba(0,0,0,0.25)`,
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLButtonElement).style.boxShadow = `0 8px 32px ${capability.glow}, 0 0 0 1px ${capability.border}`;
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLButtonElement).style.boxShadow = `0 4px 20px rgba(0,0,0,0.25)`;
      }}
    >
      {/* Subtle inner glow on hover */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none rounded-2xl"
        style={{ background: `radial-gradient(circle at 30% 30%, ${capability.glow} 0%, transparent 70%)`, opacity: 0 }}
      />

      {/* Emoji */}
      <span className="text-2xl leading-none select-none">{capability.emoji}</span>

      {/* Title */}
      <div>
        <p className="text-sm font-bold text-white leading-tight">{capability.title}</p>
        <p className="text-[11px] text-white/60 mt-1 leading-relaxed line-clamp-2">{capability.description}</p>
      </div>
    </button>
  );
}
