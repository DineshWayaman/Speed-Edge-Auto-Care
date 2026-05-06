"use client";

import { useEffect, useState } from "react";
import { Download } from "lucide-react";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed"; platform: string }>;
}

type InstallAppButtonProps = {
  className?: string;
};

export default function InstallAppButton({ className = "btn-secondary" }: InstallAppButtonProps) {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [isInstalled, setIsInstalled] = useState(false);
  const [showIosHint, setShowIosHint] = useState(false);
  const [isClient, setIsClient] = useState(false);
  const [isIos, setIsIos] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;

    setIsClient(true);
    setIsIos(/iphone|ipad|ipod/i.test(window.navigator.userAgent));

    const isStandalone =
      window.matchMedia("(display-mode: standalone)").matches ||
      (window.navigator as Navigator & { standalone?: boolean }).standalone === true;

    if (isStandalone) {
      setIsInstalled(true);
      return;
    }

    const handleBeforeInstall = (event: Event) => {
      event.preventDefault();
      setDeferredPrompt(event as BeforeInstallPromptEvent);
    };

    const handleInstalled = () => {
      setIsInstalled(true);
      setDeferredPrompt(null);
      setShowIosHint(false);
    };

    window.addEventListener("beforeinstallprompt", handleBeforeInstall);
    window.addEventListener("appinstalled", handleInstalled);

    return () => {
      window.removeEventListener("beforeinstallprompt", handleBeforeInstall);
      window.removeEventListener("appinstalled", handleInstalled);
    };
  }, []);

  const canInstall = !!deferredPrompt;

  // Keep initial client render identical to SSR to avoid hydration mismatches.
  if (!isClient || isInstalled) return null;

  const handleInstall = async () => {
    if (deferredPrompt) {
      await deferredPrompt.prompt();
      await deferredPrompt.userChoice;
      setDeferredPrompt(null);
      return;
    }

    if (isIos) {
      setShowIosHint((prev) => !prev);
    }
  };

  return (
    <div className="space-y-2">
      <button type="button" onClick={handleInstall} className={className} aria-label="Install app">
        <Download className="w-4 h-4" />
        Install App
      </button>

      {showIosHint && (
        <p className="text-xs text-secondary leading-relaxed max-w-[220px]">
          On iPhone: tap Share in Safari, then choose Add to Home Screen.
        </p>
      )}

      {!canInstall && !isIos && (
        <p className="text-xs text-muted leading-relaxed max-w-[260px]">
          Install is available after opening this site over HTTPS in a supported browser.
        </p>
      )}
    </div>
  );
}