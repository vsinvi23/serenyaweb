import React, { useState } from "react";
import { ArrowRight, Shield, Activity, CheckCircle2, Lock, RefreshCcw } from "lucide-react";
import { motion, AnimatePresence, MotionConfig } from "framer-motion";
import { Link } from "react-router-dom";

const dlpFindings = [
  { type: "Aadhaar Exposed",  channel: "Email",      sev: "CRITICAL", dot: "bg-red-500" },
  { type: "AWS Key in Repo",  channel: "Code Review", sev: "CRITICAL", dot: "bg-red-500" },
  { type: "PAN in Email",     channel: "Email",      sev: "HIGH",     dot: "bg-orange-500" },
  { type: "Credit Card Data", channel: "USB Drive",  sev: "HIGH",     dot: "bg-orange-500" },
  { type: "IBAN in Clipboard",channel: "Clipboard",  sev: "MEDIUM",   dot: "bg-yellow-500" },
];

const certs = [
  { name: "api.serenyax.com",   algo: "RSA-2048",   expiry: "2026-03-12", status: "VALID" },
  { name: "auth.serenyax.com",  algo: "ECDSA P-256", expiry: "2025-12-01", status: "EXPIRING" },
  { name: "portal.internal",   algo: "RSA-4096",   expiry: "2026-08-20", status: "VALID" },
  { name: "device-fleet-cert", algo: "ECDSA P-384", expiry: "2025-11-15", status: "EXPIRING" },
  { name: "email.serenyax.com", algo: "RSA-2048",   expiry: "2027-01-30", status: "VALID" },
];

const severityStats = [
  { label: "Critical", value: "3",  tone: "bg-red-500/10 text-red-600 dark:text-red-400" },
  { label: "High",     value: "14", tone: "bg-orange-500/10 text-orange-600 dark:text-orange-400" },
  { label: "Medium",   value: "38", tone: "bg-yellow-500/10 text-yellow-700 dark:text-yellow-400" },
  { label: "Low",      value: "92", tone: "bg-clay-soft text-clay" },
];

const DLPTab = () => (
  <motion.div key="dlp" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.25 }}>
    <div className="grid grid-cols-4 border-b border-border">
      {severityStats.map(s => (
        <div key={s.label} className={`flex flex-col items-center py-3 ${s.tone}`}>
          <span className="font-display text-xl font-semibold">{s.value}</span>
          <span className="text-[11px] mt-0.5 text-muted-foreground">{s.label}</span>
        </div>
      ))}
    </div>

    <div className="px-4 py-3">
      <div className="flex items-center gap-2 mb-2">
        <Activity className="w-3.5 h-3.5 text-clay" />
        <span className="text-muted-foreground text-[10px] font-semibold uppercase tracking-[0.12em]">Recent Findings</span>
      </div>
      <div className="space-y-1">
        {dlpFindings.map((f, i) => (
          <motion.div key={f.type} initial={{ opacity: 0, x: 8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.07 }}
            className="flex items-center justify-between gap-2 py-1.5 px-2 rounded-lg hover:bg-cream-deep">
            <div className="flex items-center gap-2 min-w-0">
              <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${f.dot}`} />
              <span className="text-foreground text-[12px] truncate">{f.type}</span>
            </div>
            <div className="flex items-center gap-2 flex-shrink-0">
              <span className="text-muted-foreground text-[10px] hidden sm:inline">{f.channel}</span>
              <span className={`text-[9px] font-semibold px-1.5 py-0.5 rounded tracking-wide ${
                f.sev === "CRITICAL" ? "bg-red-500/15 text-red-600 dark:text-red-400" :
                f.sev === "HIGH"     ? "bg-orange-500/15 text-orange-600 dark:text-orange-400" :
                                       "bg-yellow-500/15 text-yellow-700 dark:text-yellow-400"}`}>{f.sev}</span>
            </div>
          </motion.div>
        ))}
      </div>
    </div>

    <div className="px-4 pb-4 pt-2 border-t border-border">
      <div className="flex items-center justify-between mb-1.5">
        <span className="text-muted-foreground text-[10px] font-semibold uppercase tracking-[0.1em]">Coverage</span>
        <span className="text-clay text-[11px] font-semibold">78% · 247 agents</span>
      </div>
      <div className="h-1.5 bg-cream-deep rounded-full overflow-hidden">
        <motion.div className="h-full bg-clay rounded-full"
          initial={{ width: 0 }} animate={{ width: "78%" }} transition={{ duration: 1.1, delay: 0.2, ease: "easeOut" }} />
      </div>
      <div className="flex items-center gap-1.5 mt-2">
        <CheckCircle2 className="w-3 h-3 text-emerald-600 dark:text-emerald-400" />
        <span className="text-emerald-700 dark:text-emerald-400 text-[10px]">11 channels active · 50+ data types</span>
      </div>
    </div>
  </motion.div>
);

const CLMTab = () => (
  <motion.div key="clm" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.25 }}>
    <div className="grid grid-cols-3 border-b border-border">
      {[
        { label: "Total Certs", value: "1,247", tone: "text-foreground" },
        { label: "Compliance",  value: "94.3%", tone: "text-emerald-700 dark:text-emerald-400" },
        { label: "Expiring",    value: "23",    tone: "text-clay" },
      ].map(s => (
        <div key={s.label} className="flex flex-col items-center py-3">
          <span className={`font-display text-xl font-semibold ${s.tone}`}>{s.value}</span>
          <span className="text-[11px] mt-0.5 text-muted-foreground">{s.label}</span>
        </div>
      ))}
    </div>

    <div className="px-4 py-3">
      <div className="flex items-center gap-2 mb-2">
        <Lock className="w-3.5 h-3.5 text-clay" />
        <span className="text-muted-foreground text-[10px] font-semibold uppercase tracking-[0.12em]">Certificate Inventory</span>
      </div>
      <div className="space-y-1">
        {certs.map((c, i) => (
          <motion.div key={c.name} initial={{ opacity: 0, x: 8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.07 }}
            className="flex items-center justify-between gap-2 py-1.5 px-2 rounded-lg hover:bg-cream-deep">
            <div className="flex items-center gap-2 min-w-0">
              <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${c.status === "VALID" ? "bg-emerald-500" : "bg-orange-500"}`} />
              <span className="text-foreground text-[11px] truncate">{c.name}</span>
            </div>
            <div className="flex items-center gap-2 flex-shrink-0">
              <span className="text-muted-foreground text-[10px] hidden sm:inline">{c.algo}</span>
              <span className={`text-[9px] font-semibold px-1.5 py-0.5 rounded tracking-wide ${
                c.status === "VALID" ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400" : "bg-orange-500/15 text-orange-700 dark:text-orange-400"}`}>{c.status}</span>
            </div>
          </motion.div>
        ))}
      </div>
    </div>

    <div className="px-4 pb-4 pt-2 border-t border-border">
      <div className="flex items-center gap-1.5 mb-2">
        <RefreshCcw className="w-3 h-3 text-clay" />
        <span className="text-muted-foreground text-[10px] font-semibold uppercase tracking-[0.1em]">Automation</span>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
        {["Auto-Renewal ON", "ACME Active", "8 CAs linked"].map(t => (
          <span key={t} className="flex items-center gap-1.5 text-[11px] text-ink-soft">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />{t}
          </span>
        ))}
      </div>
    </div>
  </motion.div>
);

const PlatformPanel = () => {
  const [tab, setTab] = useState<"dlp" | "clm">("dlp");
  return (
    <div className="w-full max-w-[480px] rounded-2xl overflow-hidden bg-card border border-border shadow-[var(--shadow-elegant)] select-none">
      {/* Title bar */}
      <div className="flex items-center justify-between px-4 py-3 bg-cream-deep border-b border-border">
        <div className="flex items-center gap-2">
          <Shield className="w-4 h-4 text-clay" />
          <span className="text-foreground text-[13px] font-semibold">SerenyaX · Platform</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-emerald-500 motion-safe:animate-pulse" />
          <span className="text-emerald-700 dark:text-emerald-400 text-[10px] font-semibold tracking-wider uppercase">Live</span>
        </div>
      </div>

      {/* Tabs */}
      <div role="tablist" className="flex border-b border-border bg-card">
        {(["dlp", "clm"] as const).map(t => (
          <button
            key={t}
            type="button"
            role="tab"
            aria-selected={tab === t}
            onClick={() => setTab(t)}
            className={`flex-1 min-h-11 py-2.5 text-[13px] font-medium transition-colors ${
              tab === t
                ? "text-foreground border-b-2 border-clay -mb-px"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {t === "dlp" ? "Xyberguard-DLP" : "Xyberguard-CLM"}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {tab === "dlp" ? <DLPTab key="dlp" /> : <CLMTab key="clm" />}
      </AnimatePresence>
    </div>
  );
};

const capabilities = [
  "Penetration Testing",
  "Red Teaming",
  "DLP",
  "CLM",
  "VAPT",
  "Threat Intelligence",
];

const stats = [
  { value: "300+", label: "Security Assessments" },
  { value: "200+", label: "Enterprise Clients"    },
  { value: "11",   label: "DLP Channels"          },
  { value: "50+",  label: "Data Types Detected"   },
];

const HeroSection = () => {
  return (
    <MotionConfig reducedMotion="user">
      <section className="relative overflow-hidden bg-gradient-to-b from-cream to-background">
        <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 pt-32 sm:pt-36 lg:pt-44 pb-16 lg:pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">

            {/* Left: copy */}
            <motion.div
              className="lg:col-span-6 flex flex-col gap-6"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-card border border-border self-start shadow-card">
                <span className="w-1.5 h-1.5 rounded-full bg-clay" />
                <span className="text-ink-soft text-xs tracking-[0.12em] uppercase font-medium">
                  Unified Cybersecurity Platform
                </span>
              </div>

              <h1 className="font-display text-foreground text-[2.6rem] leading-[1.05] sm:text-6xl lg:text-[4.25rem] xl:text-[4.75rem] tracking-[-0.02em]">
                <span className="block">Know Before</span>
                <span className="block">
                  You're{" "}
                  <span className="text-clay italic" style={{ textDecoration: "line-through", textDecorationThickness: "2px" }}>
                    Known
                  </span>
                </span>
              </h1>

              <p className="text-ink-soft text-base sm:text-lg leading-relaxed max-w-xl">
                Enterprise-grade penetration testing, data loss prevention, and certificate lifecycle management —
                {" "}<span className="text-foreground font-medium">one platform, complete coverage.</span>
              </p>

              <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3 pt-1">
                <Link
                  to="/contact-us"
                  className="group inline-flex min-h-11 items-center justify-center gap-2 bg-primary text-primary-foreground font-medium px-6 py-3 rounded-lg shadow-primary transition-transform duration-200 hover:-translate-y-0.5 motion-reduce:hover:translate-y-0 text-[15px]"
                >
                  Get a Free Assessment
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                </Link>
                <Link
                  to="/contact-us"
                  className="inline-flex min-h-11 items-center justify-center gap-2 border border-border bg-card text-foreground font-medium px-6 py-3 rounded-lg transition-colors duration-200 hover:border-foreground/40 text-[15px]"
                >
                  Watch Demo
                </Link>
              </div>

              {/* Capability tags */}
              <div className="flex flex-col gap-3 pt-4">
                <span className="text-muted-foreground text-[11px] tracking-[0.18em] uppercase font-medium">Core Capabilities</span>
                <ul className="flex flex-wrap gap-2">
                  {capabilities.map(label => (
                    <li
                      key={label}
                      className="inline-flex items-center gap-1.5 bg-card border border-border text-ink-soft text-[13px] px-3 py-1.5 rounded-lg"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-clay flex-shrink-0" />
                      {label}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>

            {/* Right: product visual */}
            <motion.div
              className="lg:col-span-6 flex flex-col items-center lg:items-end gap-3"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="relative w-full max-w-[480px]">
                <div className="absolute -inset-6 rounded-[32px] bg-clay-soft/70 blur-2xl pointer-events-none" aria-hidden="true" />
                <div className="relative">
                  <PlatformPanel />
                </div>
              </div>
              <p className="text-[11px] italic text-muted-foreground">Illustrative</p>
            </motion.div>
          </div>
        </div>

        {/* Stats row */}
        <motion.div
          className="relative border-t border-border bg-card/70"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 lg:grid-cols-4">
              {stats.map((s, i) => (
                <motion.div
                  key={s.label}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 + i * 0.08 }}
                  className={`flex flex-col items-center justify-center text-center py-7 px-4 border-border ${
                    i % 2 === 1 ? "border-l" : ""
                  } ${i >= 2 ? "border-t" : ""} lg:border-t-0 ${i === 0 ? "lg:border-l-0" : "lg:border-l"}`}
                >
                  <span className="font-display text-3xl sm:text-4xl text-foreground leading-none">
                    {s.value}
                  </span>
                  <span className="text-muted-foreground text-[13px] mt-2">{s.label}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </section>
    </MotionConfig>
  );
};

export default HeroSection;
