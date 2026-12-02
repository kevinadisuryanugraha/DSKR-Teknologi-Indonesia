"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { MotionConfig } from "motion/react";
import type { Lang } from "@/data/site";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed"; platform: string }>;
}

interface AppContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  toggleLang: () => void;
  theme: "light" | "dark";
  toggleTheme: () => void;
  canInstall: boolean;
  isStandalone: boolean;
  promptInstall: () => Promise<void>;
}

const AppContext = createContext<AppContextValue>({
  lang: "id",
  setLang: () => {},
  toggleLang: () => {},
  theme: "light",
  toggleTheme: () => {},
  canInstall: false,
  isStandalone: false,
  promptInstall: async () => {},
});

export function Providers({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("id");
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [isStandalone, setIsStandalone] = useState(false);

  useEffect(() => {
    try {
      const savedLang = window.localStorage.getItem("dskr-lang");
      if (savedLang === "id" || savedLang === "en") {
        setLangState(savedLang);
        document.documentElement.lang = savedLang;
      }
      const savedTheme = window.localStorage.getItem("dskr-theme");
      if (savedTheme === "dark") {
        setTheme("dark");
        document.documentElement.classList.add("dark");
      }
    } catch {
      // ignore storage access issues
    }

    const standalone =
      window.matchMedia("(display-mode: standalone)").matches ||
      (window.navigator as unknown as { standalone?: boolean }).standalone === true;
    setIsStandalone(standalone);

    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js").catch(() => {
        // ignore sw errors in restricted contexts
      });
    }

    const onBeforeInstall = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };
    const onAppInstalled = () => {
      setDeferredPrompt(null);
      setIsStandalone(true);
    };

    window.addEventListener("beforeinstallprompt", onBeforeInstall);
    window.addEventListener("appinstalled", onAppInstalled);
    return () => {
      window.removeEventListener("beforeinstallprompt", onBeforeInstall);
      window.removeEventListener("appinstalled", onAppInstalled);
    };
  }, []);

  const setLang = (next: Lang) => {
    setLangState(next);
    document.documentElement.lang = next;
    try {
      window.localStorage.setItem("dskr-lang", next);
    } catch {
      // ignore
    }
  };

  const toggleLang = () => setLang(lang === "id" ? "en" : "id");

  const toggleTheme = () => {
    const next = theme === "light" ? "dark" : "light";
    setTheme(next);
    document.documentElement.classList.toggle("dark", next === "dark");
    try {
      window.localStorage.setItem("dskr-theme", next);
    } catch {
      // ignore
    }
  };

  const promptInstall = async () => {
    if (!deferredPrompt) return;
    await deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === "accepted") {
      setDeferredPrompt(null);
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <AppContext.Provider
        value={{
          lang,
          setLang,
          toggleLang,
          theme,
          toggleTheme,
          canInstall: Boolean(deferredPrompt),
          isStandalone,
          promptInstall,
        }}
      >
        {children}
      </AppContext.Provider>
    </MotionConfig>
  );
}

export function useApp() {
  return useContext(AppContext);
}
