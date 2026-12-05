"use client";

import { useEffect, useState } from "react";
import InstallPopup from "./InstallPopup";
import IOSInstallPopup from "./IOSInstallPopup";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{
    outcome: "accepted" | "dismissed";
    platform: string;
  }>;
}

type DevicePlatform = "ios" | "android" | null;

export default function InstallPWA() {
  const [platform, setPlatform] = useState<DevicePlatform>(null);
  const [deferredPrompt, setDeferredPrompt] =
    useState<BeforeInstallPromptEvent | null>(null);

  const [isOpen, setIsOpen] = useState(false);
  const [isInstalled, setIsInstalled] = useState(false);

  useEffect(() => {
    const isStandalone =
      window.matchMedia("(display-mode: standalone)").matches ||
      (navigator as Navigator & { standalone?: boolean }).standalone === true;

    if (isStandalone) {
      setIsInstalled(true);
      return;
    }

    const userAgent = navigator.userAgent;
    const isIOS =
      /iPad|iPhone|iPod/.test(userAgent) ||
      (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);

    const isAndroid = /Android/i.test(userAgent);

    if (isIOS) {
      setPlatform("ios");
      setIsOpen(true);
      return;
    }

    if (!isAndroid) return;

    setPlatform("android");

    const handleBeforeInstall = (event: Event) => {
      event.preventDefault();

      setDeferredPrompt(event as BeforeInstallPromptEvent);
      setIsOpen(true);
    };

    const handleInstalled = () => {
      setIsInstalled(true);
      setIsOpen(false);
      setDeferredPrompt(null);
    };

    window.addEventListener("beforeinstallprompt", handleBeforeInstall);
    window.addEventListener("appinstalled", handleInstalled);

    return () => {
      window.removeEventListener("beforeinstallprompt", handleBeforeInstall);
      window.removeEventListener("appinstalled", handleInstalled);
    };
  }, []);

  const handleInstall = async () => {
    if (!deferredPrompt) return;

    try {
      await deferredPrompt.prompt();

      const result = await deferredPrompt.userChoice;

      if (result.outcome === "accepted") {
        setIsInstalled(true);
      }
    } finally {
      setDeferredPrompt(null);
      setIsOpen(false);
    }
  };

  if (isInstalled) return null;

  if (platform === "ios") {
    return (
      <IOSInstallPopup
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
      />
    );
  }

  if (platform === "android") {
    return (
      <InstallPopup
        isOpen={isOpen && !!deferredPrompt}
        onClose={() => setIsOpen(false)}
        onInstall={handleInstall}
      />
    );
  }

  return null;
}