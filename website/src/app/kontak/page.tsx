"use client";

import React, { useEffect, useMemo, useState } from "react";
import { Check, Copy, Mail, MessageSquare, Printer } from "lucide-react";
import { SERVICES, SITE_INFO, WORKFLOW_STEPS } from "@/data/site";
import { useApp } from "@/components/Providers";
import { ArchStack3D, SpatialCard3D } from "@/components/Arch3D";
import { ParallaxLayer, ParallaxSectionReveal } from "@/components/ScrollParallax";

export default function KontakPage() {
  const { lang } = useApp();
  const [name, setName] = useState("");
  const [org, setOrg] = useState("");
  const [sector, setSector] = useState("Pendidikan");
  const [selectedServices, setSelectedServices] = useState<string[]>([
    "Custom System Development",
  ]);
  const [notes, setNotes] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const sec = params.get("sektor");
      if (sec === "edu") setSector("Pendidikan");
      else if (sec === "umkm") setSector("UMKM");
      else if (sec === "philanthropy") setSector("Filantropi");

      const layananParam = params.get("layanan");
      if (layananParam) {
        const slugs = layananParam.split(",").map((s) => s.trim()).filter(Boolean);
        const matched = SERVICES.filter((srv) => slugs.includes(srv.slug)).map((srv) => srv.title.id);
        if (matched.length > 0) setSelectedServices(matched);
      }

      const paket = params.get("paket");
      if (paket) {
        setNotes((prev) =>
          prev || (lang === "id" ? `Tertarik dengan skema: ${paket}.` : `Interested in scope package: ${paket}.`)
        );
      }
    } catch {
      // ignore URL parsing errors
    }
  }, [lang]);

  const toggleService = (title: string) => {
    setSelectedServices((prev) =>
      prev.includes(title) ? prev.filter((item) => item !== title) : [...prev, title]
    );
  };

  const formattedBrief = useMemo(() => {
    const lines = [
      `Halo Tim DSKR Teknologi Indonesia,`,
      `Nama: ${name || "(belum diisi)"}`,
      `Institusi / Usaha: ${org || "(belum diisi)"}`,
      `Sektor: ${sector}`,
      `Layanan diminati: ${selectedServices.join(", ") || "Konsultasi Umum"}`,
      `Ringkasan kebutuhan: ${notes || "(belum diisi)"}`,
    ];
    return lines.join("\n");
  }, [name, org, sector, selectedServices, notes]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(formattedBrief);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const waLink = `${SITE_INFO.contact.whatsappHref}?text=${encodeURIComponent(formattedBrief)}`;
  const mailLink = `mailto:${SITE_INFO.contact.email}?subject=${encodeURIComponent(
    `Konsultasi IT DSKR — ${org || name || "Prospek Baru"}`
  )}&body=${encodeURIComponent(formattedBrief)}`;

  return (
    <div className="pt-28 pb-16 print:pt-0 print:pb-0">
      <div className="px-4 pb-10 sm:px-6 lg:px-8 print:hidden">
        <span className="inline-flex items-center gap-2 rounded bg-brand px-2.5 py-1 font-mono text-[11px] font-semibold uppercase text-brand-foreground">
          {lang === "id" ? "TAHAP 01 · KONSULTASI PROYEK" : "STAGE 01 · PROJECT CONSULTATION"}
        </span>
        <h1 className="mt-5 max-w-[820px] text-[clamp(2.2rem,4.5vw,4.5rem)] font-medium leading-[0.96] tracking-[-0.04em] text-foreground">
          {lang === "id"
            ? "Petakan kebutuhan teknis Anda dalam satu sesi terarah."
            : "Map your technical scope in one focused consultation."}
        </h1>
        <p className="mt-4 max-w-[640px] text-base leading-[1.55] text-foreground/75">
          {lang === "id"
            ? "Susun ringkasan kebutuhan institusi Anda di bawah ini untuk langsung dikirim melalui WhatsApp, email resmi, disalin, atau dicetak menjadi dokumen PDF A4 siap rapat."
            : "Draft your project scope brief below to send directly via official WhatsApp, email, clipboard, or export as an A4 meeting PDF."}
        </p>
      </div>

      <div className="grid gap-px border-y border-hairline bg-hairline lg:grid-cols-12 print:hidden">
        {/* Interactive Consultation Brief Builder */}
        <div className="bg-background p-6 lg:col-span-7 lg:p-8">
          <h2 className="text-xl font-medium tracking-[-0.02em] text-foreground">
            {lang === "id" ? "Penyusun Ringkasan Konsultasi" : "Consultation Brief Builder"}
          </h2>

          <div className="mt-6 space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="font-mono text-[11px] uppercase text-foreground/65">
                  {lang === "id" ? "Nama Anda" : "Your Name"}
                </span>
                <input
                  type="text"
                  name="name"
                  autoComplete="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={lang === "id" ? "Misal: Ust. Ahmad / Budi" : "e.g. Ahmad / Sarah"}
                  className="mt-1.5 h-10 w-full rounded-md border border-hairline bg-card px-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                />
              </label>

              <label className="block">
                <span className="font-mono text-[11px] uppercase text-foreground/65">
                  {lang === "id" ? "Institusi / UMKM" : "Organization / MSME"}
                </span>
                <input
                  type="text"
                  name="organization"
                  autoComplete="organization"
                  value={org}
                  onChange={(e) => setOrg(e.target.value)}
                  placeholder={lang === "id" ? "Misal: Pondok Pesantren / Toko" : "e.g. Boarding School / Company"}
                  className="mt-1.5 h-10 w-full rounded-md border border-hairline bg-card px-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                />
              </label>
            </div>

            <div>
              <span className="font-mono text-[11px] uppercase text-foreground/65">
                {lang === "id" ? "Sektor Organisasi" : "Sector"}
              </span>
              <div
                role="group"
                aria-label={lang === "id" ? "Sektor organisasi" : "Organization sector"}
                className="mt-1.5 flex flex-wrap gap-2"
              >
                {[
                  { id: "Pendidikan", en: "Education" },
                  { id: "UMKM", en: "MSME" },
                  { id: "Filantropi", en: "Philanthropy" },
                ].map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    aria-pressed={sector === s.id}
                    onClick={() => setSector(s.id)}
                    className={`rounded-md border px-3 py-1.5 text-xs font-medium transition-colors ${
                      sector === s.id
                        ? "border-foreground bg-primary text-primary-foreground"
                        : "border-hairline bg-card text-foreground/75"
                    }`}
                  >
                    {lang === "id" ? s.id : s.en}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <span className="font-mono text-[11px] uppercase text-foreground/65">
                {lang === "id" ? "Pilih Layanan yang Dibutuhkan" : "Select Needed Services"}
              </span>
              <div
                role="group"
                aria-label={lang === "id" ? "Layanan yang dibutuhkan" : "Needed services"}
                className="mt-1.5 flex flex-wrap gap-2"
              >
                {SERVICES.map((srv) => {
                  const title = srv.title.id;
                  const active = selectedServices.includes(title);
                  return (
                    <button
                      key={srv.slug}
                      type="button"
                      aria-pressed={active}
                      onClick={() => toggleService(title)}
                      className={`rounded-md border px-3 py-1.5 text-xs font-medium transition-colors ${
                        active
                          ? "border-foreground bg-brand text-brand-foreground"
                          : "border-hairline bg-card text-foreground/75"
                      }`}
                    >
                      {srv.num} · {srv.shortTitle[lang]}
                    </button>
                  );
                })}
              </div>
            </div>

            <label className="block">
              <span className="font-mono text-[11px] uppercase text-foreground/65">
                {lang === "id" ? "Ceritakan Masalah atau Target Anda" : "Describe Your Goal or Challenge"}
              </span>
              <textarea
                rows={4}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder={
                  lang === "id"
                    ? "Misal: Butuh sistem PPDB online, penataan Wi-Fi asrama, dan pelatihan AI untuk guru..."
                    : "e.g. We need an online admissions portal, dormitory Wi-Fi setup, and AI training..."
                }
                className="mt-1.5 w-full rounded-md border border-hairline bg-card p-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              />
            </label>

            {/* Static-Safe Dispatch Actions */}
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={waLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center gap-2 rounded-md bg-primary px-4 text-xs font-medium text-primary-foreground"
              >
                <MessageSquare className="size-3.5 text-brand" />
                {lang === "id" ? "Kirim via WhatsApp" : "Send via WhatsApp"}
              </a>
              <a
                href={mailLink}
                className="inline-flex h-10 items-center gap-2 rounded-md border border-hairline bg-card px-4 text-xs font-medium text-foreground hover:bg-accent"
              >
                <Mail className="size-3.5" />
                {lang === "id" ? "Buka Draft Email" : "Open Email Draft"}
              </a>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex h-10 items-center gap-2 rounded-md border border-hairline bg-background px-4 text-xs font-medium text-foreground hover:bg-accent"
              >
                {copied ? <Check className="size-3.5 text-pos" /> : <Copy className="size-3.5" />}
                {copied
                  ? lang === "id"
                    ? "Tersalin!"
                    : "Copied!"
                  : lang === "id"
                  ? "Salin Ringkasan"
                  : "Copy Brief"}
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-md border border-hairline bg-card px-4 text-xs font-medium text-foreground hover:bg-accent"
              >
                <Printer className="size-3.5" />
                {lang === "id" ? "Cetak / Simpan PDF Brief" : "Print / Save PDF Brief"}
              </button>
            </div>
          </div>
        </div>

        {/* Official Contact Details + Live 3D Preview */}
        <div className="flex min-w-0 flex-col justify-between bg-card p-6 lg:col-span-5 lg:p-8">
          <div className="space-y-5">
            <div className="flex items-center justify-between border-b border-hairline pb-3">
              <h2 className="text-base font-medium text-foreground">
                {lang === "id" ? "Kanal Komunikasi Resmi" : "Official Channels"}
              </h2>
              <span className="rounded bg-brand px-2 py-0.5 font-mono text-[10px] font-semibold uppercase text-brand-foreground">
                {lang === "id" ? "RESMI · AKTIF" : "OFFICIAL"}
              </span>
            </div>

            <div className="space-y-4 text-sm">
              <div>
                <p className="font-mono text-[10px] uppercase text-foreground/65">
                  {lang === "id" ? "ALAMAT KANTOR" : "OFFICE ADDRESS"}
                </p>
                <p className="mt-1 text-foreground">{SITE_INFO.contact.address[lang]}</p>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase text-foreground/65">WHATSAPP</p>
                <p className="mt-1 font-mono text-foreground">{SITE_INFO.contact.whatsappDisplay}</p>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase text-foreground/65">EMAIL</p>
                <p className="mt-1 font-mono text-foreground">{SITE_INFO.contact.email}</p>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase text-foreground/65">
                  {lang === "id" ? "JAM OPERASIONAL" : "HOURS"}
                </p>
                <p className="mt-1 text-foreground/80">{SITE_INFO.contact.hours[lang]}</p>
              </div>
            </div>
          </div>

          <SpatialCard3D maxTilt={4} className="mt-8 rounded-lg">
            <div className="rounded-lg border border-white/10 bg-[#08162E] p-4 text-white">
              <p className="font-mono text-[10px] uppercase tracking-wider text-[#93C5FD]">
                {lang === "id" ? "Pratinjau Pesan" : "Message Preview"}
              </p>
              <pre className="mt-2 whitespace-pre-wrap font-mono text-[11px] leading-[1.5] text-white/90">
                {formattedBrief}
              </pre>
            </div>
          </SpatialCard3D>
        </div>
      </div>

      {/* 3D Delivery Architecture + 7-Step Flow */}
      <div className="px-4 pt-12 sm:px-6 lg:px-8 print:hidden">
        <ParallaxLayer range={14}>
          <ParallaxSectionReveal>
            <ArchStack3D context="contact" />
          </ParallaxSectionReveal>
        </ParallaxLayer>
      </div>

      <div className="px-4 pt-12 sm:px-6 lg:px-8 print:hidden">
        <h2 className="text-xl font-medium tracking-[-0.02em] text-foreground">
          {lang === "id" ? "Alur Kerja Sama 7 Tahap" : "7-Stage Collaboration Workflow"}
        </h2>
        <div className="mt-5 grid grid-cols-1 gap-px border border-hairline bg-hairline sm:grid-cols-2 lg:grid-cols-4">
          {WORKFLOW_STEPS.map((st) => (
            <div key={st.step} className="bg-background p-5">
              <span className="font-mono text-xs text-foreground/65">{st.step}</span>
              <h3 className="mt-2 text-sm font-medium text-foreground">{st.title[lang]}</h3>
              <p className="mt-1.5 text-xs leading-[1.45] text-foreground/70">{st.desc[lang]}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Print-Only Formal A4 Meeting Brief */}
      <div className="hidden space-y-6 pt-4 text-[#012048] print:block">
        <div className="flex items-start justify-between border-b-2 border-[#012048] pb-4">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-[#526174]">
              {SITE_INFO.brand}
            </p>
            <h2 className="mt-1 text-2xl font-semibold tracking-tight">
              {lang === "id"
                ? "Ringkasan Kebutuhan Konsultasi IT (Project Brief)"
                : "Executive IT Consultation Brief"}
            </h2>
          </div>
          <span className="rounded border border-[#012048] px-2.5 py-1 font-mono text-xs font-semibold">
            {lang === "id" ? "TAHAP 01 · KONSULTASI" : "STAGE 01 · CONSULTATION"}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-4 border border-[#e4e4e4] p-4 text-sm">
          <div>
            <p className="font-mono text-[10px] uppercase text-[#666666]">
              {lang === "id" ? "PIC / Pemohon" : "Requester"}
            </p>
            <p className="mt-1 font-medium">{name || "-"}</p>
          </div>
          <div>
            <p className="font-mono text-[10px] uppercase text-[#666666]">
              {lang === "id" ? "Institusi / Perusahaan" : "Organization"}
            </p>
            <p className="mt-1 font-medium">{org || "-"}</p>
          </div>
          <div>
            <p className="font-mono text-[10px] uppercase text-[#666666]">
              {lang === "id" ? "Sektor" : "Sector"}
            </p>
            <p className="mt-1 font-medium">
              {lang === "en"
                ? sector === "Pendidikan"
                  ? "Education"
                  : sector === "UMKM"
                  ? "MSME"
                  : "Philanthropy"
                : sector}
            </p>
          </div>
          <div>
            <p className="font-mono text-[10px] uppercase text-[#666666]">
              {lang === "id" ? "Kontak DSKR" : "DSKR Contact"}
            </p>
            <p className="mt-1 font-mono text-xs">
              {SITE_INFO.contact.email} · {SITE_INFO.contact.whatsappDisplay}
            </p>
          </div>
        </div>

        <div>
          <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#555555]">
            {lang === "id" ? "Layanan yang Diminati" : "Selected Service Scopes"}
          </h3>
          <ul className="mt-2 space-y-2 border border-[#e4e4e4] p-4 text-sm">
            {SERVICES.filter((s) => selectedServices.includes(s.title.id)).map((srv) => (
              <li key={srv.slug} className="border-b border-[#eeeeee] pb-2 last:border-b-0 last:pb-0">
                <span className="font-semibold">
                  {srv.num}. {srv.title[lang]}
                </span>
                <p className="text-xs text-[#444444]">{srv.tagline[lang]}</p>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#555555]">
            {lang === "id" ? "Catatan Masalah & Target Operasional" : "Operational Notes & Goals"}
          </h3>
          <div className="mt-2 whitespace-pre-wrap border border-[#e4e4e4] p-4 text-sm leading-relaxed">
            {notes || (lang === "id" ? "(Tidak ada catatan tambahan)" : "(No additional notes)")}
          </div>
        </div>
      </div>
    </div>
  );
}
