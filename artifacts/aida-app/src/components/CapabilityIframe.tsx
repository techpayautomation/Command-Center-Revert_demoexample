import { useState, useRef, useEffect } from "react";
import { ArrowLeft, X, ExternalLink, Building2, CheckCircle2, ArrowUpRight, Globe } from "lucide-react";
import type { Capability } from "./CapabilityGrid";

interface IframeState {
  iframeURL: string;
  scrollY: number;
  activeSection: string;
  lastPrompt: string;
  sessionData: Record<string, unknown>;
  timestamp: number;
}

const STATE_PREFIX = "aida-session-";

function loadState(projectId: string): IframeState | null {
  try {
    const raw = localStorage.getItem(STATE_PREFIX + projectId);
    return raw ? (JSON.parse(raw) as IframeState) : null;
  } catch { return null; }
}

function mergeAndSave(projectId: string, patch: Partial<IframeState>) {
  try {
    const existing: Partial<IframeState> = loadState(projectId) ?? {};
    localStorage.setItem(
      STATE_PREFIX + projectId,
      JSON.stringify({ ...existing, ...patch, timestamp: Date.now() })
    );
  } catch {}
}

interface Props {
  capability: Capability;
  projectId: string;
  brandName: string;
  brandLogo?: string | null;
  brandColor: string;
  projectName: string;
  onBack: () => void;
  onClose: () => void;
}

export default function CapabilityIframe({
  capability, projectId, brandName, brandLogo, brandColor, projectName, onBack, onClose,
}: Props) {
  const [loaded, setLoaded] = useState(false);
  const [autoSaved, setAutoSaved] = useState(false);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const url = capability.iframeURL;

  // Listen for SAVE_STATE messages from the iframe
  useEffect(() => {
    const handler = (event: MessageEvent) => {
      if (event.data?.type === "SAVE_STATE" && event.data.payload) {
        mergeAndSave(projectId, event.data.payload);
      }
    };
    window.addEventListener("message", handler);
    return () => window.removeEventListener("message", handler);
  }, [projectId]);

  // Auto-save heartbeat every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      mergeAndSave(projectId, { iframeURL: url });
      setAutoSaved(true);
      setTimeout(() => setAutoSaved(false), 1500);
    }, 5000);
    return () => clearInterval(interval);
  }, [projectId, url]);

  // On iframe load: send RESTORE_STATE with saved state
  const handleLoad = () => {
    setLoaded(true);
    const saved = loadState(projectId);
    if (saved && iframeRef.current?.contentWindow) {
      try {
        iframeRef.current.contentWindow.postMessage(
          { type: "RESTORE_STATE", payload: saved },
          "*"
        );
      } catch {}
    }
    mergeAndSave(projectId, { iframeURL: url });
  };

  const hostname = url ? (() => { try { return new URL(url).hostname; } catch { return url; } })() : "";

  return (
    <div className="relative flex flex-col h-full rounded-2xl overflow-hidden border border-[#E2E4EA] shadow-md bg-white">
      {/* Top nav bar */}
      <div className="flex-shrink-0 flex items-center justify-between px-4 py-3 border-b border-[#E2E4EA] bg-white">
        <div className="flex items-center gap-3 min-w-0">
          <button
            onClick={onBack}
            className="flex items-center gap-1.5 text-xs font-semibold text-[#6B7280] hover:text-[#6B4EFF] bg-[#F5F6FA] hover:bg-[#EEE9FF] px-3 py-1.5 rounded-lg transition-all flex-shrink-0"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back
          </button>

          <div className="h-4 w-px bg-[#E2E4EA] flex-shrink-0" />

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
            <span className="text-xs font-bold text-[#6B4EFF] flex items-center gap-1 flex-shrink-0">
              {capability.emoji && <span>{capability.emoji}</span>}
              <span className="truncate">{capability.title} Workspace</span>
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2 flex-shrink-0">
          {autoSaved && (
            <span className="flex items-center gap-1 text-[10px] text-emerald-500 font-semibold animate-pulse">
              <CheckCircle2 className="w-3 h-3" />
              Saved
            </span>
          )}
          {!capability.external && (
            <a
              href={url}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1 text-xs text-[#9CA3AF] hover:text-[#6B4EFF] transition-colors"
              title="Open in new tab"
            >
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          )}
          <button
            onClick={onClose}
            className="w-7 h-7 flex items-center justify-center rounded-lg text-[#C4C9D4] hover:text-[#374151] hover:bg-[#F5F6FA] transition-colors"
            title="Close"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* External tool — launch screen */}
      {capability.external ? (
        <div className="flex-1 flex flex-col items-center justify-center gap-6 px-8 py-12 bg-[#F5F6FA]">
          {/* Icon */}
          <div
            className="w-20 h-20 rounded-3xl flex items-center justify-center shadow-lg"
            style={{ background: capability.gradient }}
          >
            <span className="text-4xl select-none">{capability.emoji}</span>
          </div>

          {/* Title + description */}
          <div className="text-center max-w-sm">
            <h2 className="text-xl font-bold text-[#111827] mb-2">{capability.title}</h2>
            <p className="text-sm text-[#6B7280] leading-relaxed">{capability.description}</p>
          </div>

          {/* Domain pill */}
          <div className="flex items-center gap-2 bg-white border border-[#E2E4EA] rounded-full px-4 py-2 shadow-sm">
            <Globe className="w-3.5 h-3.5 text-[#9CA3AF]" />
            <span className="text-xs text-[#6B7280] font-mono">{hostname}</span>
          </div>

          {/* Launch button */}
          <a
            href={url}
            target="_blank"
            rel="noreferrer"
            onClick={() => mergeAndSave(projectId, { iframeURL: url })}
            className="inline-flex items-center gap-2.5 bg-[#6B4EFF] text-white text-sm font-bold px-8 py-3.5 rounded-2xl shadow-lg hover:bg-[#5a3de8] hover:shadow-[0_8px_24px_rgba(107,78,255,.4)] transition-all active:scale-[.98]"
          >
            Launch {capability.title} Workspace
            <ArrowUpRight className="w-4 h-4" />
          </a>

          <p className="text-[11px] text-[#C4C9D4] text-center max-w-xs">
            This workspace runs on an external platform. It will open in a new tab where your session is fully supported.
          </p>
        </div>
      ) : (
        <>
          {/* Loading progress bar */}
          {!loaded && (
            <div className="flex-shrink-0 h-0.5 bg-[#F5F6FA] overflow-hidden">
              <div
                className="h-full bg-[#6B4EFF] rounded-full"
                style={{ width: "40%", animation: "aida-progress 1.4s ease-in-out infinite" }}
              />
            </div>
          )}

          {/* Loading overlay */}
          {!loaded && (
            <div className="absolute inset-0 top-[53px] flex flex-col items-center justify-center gap-4 bg-white z-10 pointer-events-none">
              <div className="w-10 h-10 rounded-full border-[3px] border-[#EEE9FF] border-t-[#6B4EFF] animate-spin" />
              <p className="text-sm font-medium text-[#6B7280]">Opening Campaign Workspace...</p>
            </div>
          )}

          {/* Embedded iframe */}
          <iframe
            ref={iframeRef}
            key={url}
            src={url}
            title={`${capability.title} Workspace`}
            className="flex-1 w-full border-none"
            allow="clipboard-write; clipboard-read; fullscreen"
            onLoad={handleLoad}
            style={{ minHeight: 0 }}
          />
        </>
      )}
    </div>
  );
}
