"use client";

import { useEffect, useRef, useState } from "react";
import { Download } from "lucide-react";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed"; platform: string }>;
}

type InstallAppButtonProps = {
  className?: string;
};

// How long (ms) to wait for beforeinstallprompt before deciding it won't come.
const PROMPT_WAIT_MS = 3000;

export default function InstallAppButton({ className = "btn-secondary" }: InstallAppButtonProps) {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [isInstalled, setIsInstalled] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [isClient, setIsClient] = useState(false);
  const [promptReady, setPromptReady] = useState(false);
  const isIosRef = useRef(false);
  const isAndroidRef = useRef(false);
  const isChromeRef = useRef(false);

  useEffect(() => {
    const ua = window.navigator.userAgent;
    isIosRef.current = /iphone|ipad|ipod/i.test(ua);
    isAndroidRef.current = /android/i.test(ua);
    isChromeRef.current = /chrome|crios/i.test(ua);

    const isStandalone =
      window.matchMedia("(display-mode: standalone)").matches ||
      (window.navigator as Navigator & { standalone?: boolean }).standalone === true;

    if (isStandalone) {
      setIsInstalled(true);
      return;
    }

    setIsClient(true);

    const handleBeforeInstall = (event: Event) => {
      event.preventDefault();
      setDeferredPrompt(event as BeforeInstallPromptEvent);
      setPromptReady(true);
      setShowHint(false);
    };

    const handleInstalled = () => {
      setIsInstalled(true);
      setDeferredPrompt(null);
      setShowHint(false);
    };

    window.addEventListener("beforeinstallprompt", handleBeforeInstall);
    window.addEventListener("appinstalled", handleInstalled);

    // After the wait window, if no prompt arrived, mark as ready anyway
    // so the button can still show fallback instructions on click.
    const timer = setTimeout(() => setPromptReady(true), PROMPT_WAIT_MS);

    return () => {
      window.removeEventListener("beforeinstallprompt", handleBeforeInstall);
      window.removeEventListener("appinstalled", handleInstalled);
      clearTimeout(timer);
    };
  }, []);

  // SSR and early client render: nothing shown until client is ready.
  if (!isClient || isInstalled) return null;

  const handleInstall = async () => {
    if (deferredPrompt) {
      await deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      if (outcome === "accepted") {
        setDeferredPrompt(null);
        setShowHint(false);
      }
      return;
    }

    // Show platform-appropriate manual instructions.
    setShowHint(true);
  };

  const hintText = isIosRef.current
    ? "In Safari: tap Share then choose Add to Home Screen."
    : isAndroidRef.current && isChromeRef.current
    ? "In Chrome: tap ⋮ menu then choose Add to Home screen."
    : "Open this site in Chrome on Android for the best install experience.";

  return (
    <div className="space-y-2">
      <button
        type="button"
        onClick={handleInstall}
        disabled={!promptReady}
        className={className}
        aria-label="Install app"
      >
        <Download className="w-4 h-4" />
        {promptReady ? "Install App" : "Loading..."}
      </button>

      {showHint && (
        <p className="text-xs text-secondary leading-relaxed max-w-[240px]">
          {hintText}
        </p>
      )}
    </div>
  );
}