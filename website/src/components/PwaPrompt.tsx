"use client";

import React, { useState } from "react";
import { Download, X } from "lucide-react";
import { useApp } from "./Providers";

export function PwaPrompt() {
  const { lang, canInstall, promptInstall, isStandalone } = useApp();
  const [dismissed, setDismissed] = useState(false);

  if (isStandalone || !canInstall || dismissed) {
    return null;
  }

  return (
    <div
      role="region"
      aria-label="Install App"
      className="fixed bottom-20 right-3 z-40 max-w-[300px] rounded-xl border border-hairline bg-background/95 p-3 shadow-[0_18px_40px_-12px_rgba(0,0,0,0.25)] backdrop-blur-md lg:bottom-5 lg:right-5"
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="flex size-7 shrink-0 items-center justify-center rounded bg-brand font-mono text-[10px] font-bold text-brand-foreground">
            PWA
          </span>
          <div>
            <p className="text-xs font-medium text-foreground">
              {lang === "id" ? "Pasang Aplikasi DSKR" : "Install DSKR App"}
            </p>
            <p className="text-[11px] text-foreground/65">
              {lang === "id" ? "Akses cepat & mode offline" : "Fast launch & offline cache"}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setDismissed(true)}
          aria-label={lang === "id" ? "Tutup" : "Dismiss"}
          className="flex size-7 items-center justify-center rounded text-foreground/65 hover:bg-accent hover:text-foreground"
        >
          <X className="size-3.5" />
        </button>
      </div>
      <button
        type="button"
        onClick={promptInstall}
        className="mt-2.5 flex h-9 w-full items-center justify-center gap-1.5 rounded-md bg-primary text-xs font-medium text-primary-foreground transition-opacity hover:opacity-90"
      >
        <Download className="size-3.5 text-current" />
        {lang === "id" ? "Install ke Perangkat" : "Install to Device"}
      </button>
    </div>
  );
}
