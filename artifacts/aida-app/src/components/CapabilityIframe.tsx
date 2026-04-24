import { useState } from "react";
import { ArrowLeft, X, ExternalLink, Building2 } from "lucide-react";
import type { Capability } from "./CapabilityGrid";

const TOOL_URL = "https://app.mavic.ai/home/announcements/releases";

interface Props {
  capability: Capability;
  brandName: string;
  brandLogo?: string | null;
  brandColor: string;
  projectName: string;
  onBack: () => void;
  onClose: () => void;
}

export default function CapabilityIframe({ capability, brandName, brandLogo, brandColor, projectName, onBack, onClose }: Props) {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="flex flex-col h-full rounded-2xl overflow-hidden border border-[#E2E4EA] shadow-md bg-white animate-fade-in">
      {/* Top nav bar */}
      <div className="flex-shrink-0 flex items-center justify-between px-4 py-3 border-b border-[#E2E4EA] bg-white">
        {/* Left — back + info */}
        <div className="flex items-center gap-3 min-w-0">
          <button
            onClick={onBack}
            className="flex items-center gap-1.5 text-xs font-semibold text-[#6B7280] hover:text-[#6B4EFF] bg-[#F5F6FA] hover:bg-[#EEE9FF] px-3 py-1.5 rounded-lg transition-all flex-shrink-0"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back
          </button>

          <div className="h-4 w-px bg-[#E2E4EA] flex-shrink-0" />

          {/* Breadcrumb */}
          <div className="flex items-center gap-2 min-w-0">
            {brandLogo ? (
              <img src={brandLogo} alt={brandName} className="w-5 h-5 object-contain rounded flex-shrink-0" />
            ) : (
              <div className="w-5 h-5 rounded flex items-center justify-center flex-shrink-0" style={{ background: brandColor + "22" }}>
                <Building2 className="w-3 h-3" style={{ color: brandColor }} />
              </div>
            )}
            <span className="text-xs text-[#9CA3AF] truncate hidden sm:block">{brandName}</span>
            <span className="text-[#E2E4EA] text-xs hidden sm:block">/</span>
            <span className="text-xs font-semibold text-[#374151] truncate">{projectName}</span>
            <span className="text-[#E2E4EA] text-xs">/</span>
            <span className="text-xs font-bold text-[#6B4EFF] truncate flex items-center gap-1">
              <span>{capability.emoji}</span>
              {capability.title} Workspace
            </span>
          </div>
        </div>

        {/* Right — open + close */}
        <div className="flex items-center gap-2 flex-shrink-0">
          <a
            href={TOOL_URL}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1 text-xs text-[#9CA3AF] hover:text-[#6B4EFF] transition-colors"
            title="Open in new tab"
          >
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
          <button
            onClick={onClose}
            className="w-7 h-7 flex items-center justify-center rounded-lg text-[#C4C9D4] hover:text-[#374151] hover:bg-[#F5F6FA] transition-colors"
            title="Close"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Loading shimmer */}
      {!loaded && (
        <div className="absolute inset-x-0 top-[49px] h-1 overflow-hidden">
          <div className="h-full bg-gradient-to-r from-transparent via-[#6B4EFF] to-transparent animate-[aida-shimmer_1.5s_ease-in-out_infinite]" style={{ width: "60%", marginLeft: "-10%" }} />
        </div>
      )}

      {/* Iframe */}
      <iframe
        src={TOOL_URL}
        title={`${capability.title} Workspace`}
        className="flex-1 w-full border-none"
        allow="fullscreen"
        onLoad={() => setLoaded(true)}
        style={{ minHeight: 0 }}
      />
    </div>
  );
}
