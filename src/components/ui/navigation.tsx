import { useState, useEffect, useRef } from "react";
import { Menu, X, ChevronDown, Sun, Moon, ArrowRight } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { useTheme } from "next-themes";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

import logoSolid from "@/assets/images/logo.png";
import logoTransparent from "@/assets/images/logolight.png";
import internet from "@/assets/images/internet.png";
import AIicon from "@/assets/images/artificial-intelligence.png";
import networkIcon from "@/assets/images/teamwork.png";
import codeReviewIcon from "@/assets/images/code.png";
import ApplicationIcon from "@/assets/images/app-store.png";
import cloudIcon from "@/assets/images/cloud-computing.png";
import asmIcon from "@/assets/images/security-shield.png";
import redTeamIcon from "@/assets/images/hacker.png";
import solutionIcon from "@/assets/images/digital-certificate.png";

type NavItem = { label: string; to?: string; hasDropdown?: boolean };

const navItems: NavItem[] = [
  { label: "Services", hasDropdown: true },
  { label: "Solutions", hasDropdown: true },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact-us" },
];

const servicesDropdown = {
  Pentest: [
    { label: "Web Applications Pentest", desc: "OWASP-aligned testing of web app attack surfaces", icon: internet, to: "/application-security/pentest" },
    { label: "AI & ML Pentest", desc: "Security review of AI models, pipelines and APIs", icon: AIicon, to: "/ai-ml-penetration-testing" },
    { label: "Network Pentest", desc: "Internal and external network security assessment", icon: networkIcon, to: "/NetworkPentest/pentest" },
  ],
  "App Security": [
    { label: "Secure Code Review", desc: "Manual and automated source code vulnerability analysis", icon: codeReviewIcon, to: "/secure-code-review" },
    { label: "Dynamic Application Security Testing", desc: "Runtime scanning of live applications for exploitable flaws", icon: ApplicationIcon, to: "/dast" },
  ],
  "Network & Cloud Security": [
    { label: "Cloud Configuration Review", desc: "Misconfiguration and compliance audits for cloud environments", icon: cloudIcon, to: "/cloud-security-review" },
    { label: "Attack Surface Management", desc: "Continuous discovery and monitoring of external-facing assets", icon: asmIcon, to: "/asm" },
  ],
  "InfoSec & SOC": [
    { label: "Red Teaming", desc: "Adversary simulation to test detection and response", icon: redTeamIcon, to: "/red-teaming" },
    { label: "Digital Risk Assessment", desc: "Identify and quantify business-critical digital risks", icon: internet, to: "/digital-risk-assessment" },
  ],
};

type ServiceSection = keyof typeof servicesDropdown;

const solutionsDropdown = [
  { label: "Xyberguard-CLM", desc: "Automated PKI certificate lifecycle management at scale", icon: solutionIcon, to: "/CertAxis" },
  { label: "Xyberguard-DLP", desc: "Enterprise data loss prevention across 11 monitoring channels", icon: asmIcon, to: "/xyberguard-dlp" },
];

const linkBase =
  "inline-flex items-center rounded-full px-3.5 py-2 text-[15px] font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";
const linkIdle = "text-foreground/75 hover:text-foreground hover:bg-foreground/[0.05]";
const linkActive = "text-foreground bg-foreground/[0.05]";
const eyebrow = "text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground";
const iconChip =
  "flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-clay-soft transition-transform duration-300 group-hover:scale-105";

/* Logo: faux-bold by stacking offset copies (it's a raster PNG, so font-weight can't apply). */
const LogoStack = ({ src, className }: { src: string; className: string }) => (
  // The source PNG is a 500x500 canvas with the wordmark in the middle: size the image
  // larger than the box and centre it, which crops away the empty padding.
  // Transforms are set inline so the centring and the 0.6px faux-bold offset compose
  // (Tailwind translate utilities would override each other).
  <span className={`relative block h-11 w-[150px] sm:w-[170px] ${className}`}>
    {[
      "translate(calc(-50% + 0.6px), -50%)",
      "translate(calc(-50% - 0.6px), -50%)",
      "translate(-50%, calc(-50% + 0.6px))",
    ].map((transform) => (
      <img
        key={transform}
        src={src}
        alt=""
        aria-hidden="true"
        className="absolute left-1/2 top-1/2 w-[160px] sm:w-[180px] max-w-none"
        style={{ transform }}
      />
    ))}
    <img
      src={src}
      alt="SerenyaX logo"
      className="absolute left-1/2 top-1/2 w-[160px] sm:w-[180px] max-w-none"
      style={{ transform: "translate(-50%, -50%)" }}
    />
  </span>
);

const LogoMark = () => (
  <Link
    to="/"
    className="inline-block rounded-md transition-opacity duration-300 hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
  >
    <LogoStack src={logoSolid} className="dark:hidden" />
    <LogoStack src={logoTransparent} className="hidden dark:block" />
  </Link>
);

const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [activeSection, setActiveSection] = useState<ServiceSection>("Pentest");
  const [mobileOpenGroup, setMobileOpenGroup] = useState<string | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [mounted, setMounted] = useState(false);
  const closeTimer = useRef<number | undefined>(undefined);
  const navRef = useRef<HTMLElement>(null);
  const location = useLocation();
  const { theme, resolvedTheme, setTheme } = useTheme();
  const reduceMotion = useReducedMotion() ?? false;
  const isDark = (resolvedTheme ?? theme) === "dark";

  const openMenu = (label: string) => {
    window.clearTimeout(closeTimer.current);
    setOpenDropdown(label);
  };
  const scheduleClose = () => {
    window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setOpenDropdown(null), 150);
  };
  const closeMenus = () => {
    window.clearTimeout(closeTimer.current);
    setOpenDropdown(null);
    setIsMenuOpen(false);
  };

  useEffect(() => {
    setMounted(true);
  }, []);

  // Close everything on route change
  useEffect(() => {
    setIsMenuOpen(false);
    setOpenDropdown(null);
    setMobileOpenGroup(null);
  }, [location.pathname]);

  // Subtle shadow once scrolled
  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Escape closes menus; outside click closes dropdowns; resizing to desktop closes the sheet
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        window.clearTimeout(closeTimer.current);
        setOpenDropdown(null);
        setIsMenuOpen(false);
      }
    };
    const onPointer = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        window.clearTimeout(closeTimer.current);
        setOpenDropdown(null);
      }
    };
    const onResize = () => {
      if (window.innerWidth >= 1024) setIsMenuOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onPointer);
    window.addEventListener("resize", onResize);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onPointer);
      window.removeEventListener("resize", onResize);
      window.clearTimeout(closeTimer.current);
    };
  }, []);

  // Lock page scroll while the mobile sheet is open
  useEffect(() => {
    if (!isMenuOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [isMenuOpen]);

  const panelMotion = {
    initial: reduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 },
    animate: { opacity: 1, y: 0 },
    exit: reduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 },
    transition: { duration: reduceMotion ? 0 : 0.18, ease: [0.22, 1, 0.36, 1] as const },
  };

  return (
    <>
      <nav
        ref={navRef}
        aria-label="Primary"
        className={`fixed inset-x-0 top-0 z-50 border-b border-border bg-background/80 backdrop-blur-xl transition-shadow duration-300 ${
          isScrolled ? "shadow-card" : "shadow-none"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <LogoMark />

          {/* Desktop links */}
          <div className="hidden items-center gap-1 lg:flex">
            {navItems.map((item) => {
              if (!item.hasDropdown) {
                const active = location.pathname === item.to;
                return (
                  <Link
                    key={item.label}
                    to={item.to ?? "/"}
                    aria-current={active ? "page" : undefined}
                    className={`${linkBase} ${active ? linkActive : linkIdle}`}
                  >
                    {item.label}
                  </Link>
                );
              }

              const isOpen = openDropdown === item.label;
              const centered = item.label === "Services";

              return (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => openMenu(item.label)}
                  onMouseLeave={scheduleClose}
                  onBlur={(e) => {
                    if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setOpenDropdown(null);
                  }}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-haspopup="true"
                    onClick={() => openMenu(item.label)}
                    onFocus={() => openMenu(item.label)}
                    className={`${linkBase} gap-1.5 ${isOpen ? linkActive : linkIdle}`}
                  >
                    {item.label}
                    <ChevronDown
                      aria-hidden="true"
                      className={`h-4 w-4 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
                    />
                  </button>

                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        key={item.label}
                        {...panelMotion}
                        style={{ x: centered ? "-50%" : 0 }}
                        className={`absolute top-full pt-3 ${centered ? "left-1/2 w-[40rem]" : "left-0 w-[22rem]"}`}
                      >
                        <div className="overflow-hidden rounded-2xl border border-t-2 border-border border-t-clay bg-popover text-popover-foreground shadow-elegant">
                          {centered ? (
                            <div className="grid grid-cols-[12.5rem_1fr]">
                              <div className="border-r border-border bg-cream-deep/60 p-3">
                                <p className={`${eyebrow} px-2.5 pb-2 pt-1`}>Services</p>
                                <div className="flex flex-col gap-0.5">
                                  {(Object.keys(servicesDropdown) as ServiceSection[]).map((section) => {
                                    const active = activeSection === section;
                                    return (
                                      <button
                                        key={section}
                                        type="button"
                                        onMouseEnter={() => setActiveSection(section)}
                                        onFocus={() => setActiveSection(section)}
                                        className={`flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-left text-[13px] font-medium leading-tight transition-colors duration-200 ${
                                          active
                                            ? "bg-card text-foreground shadow-card"
                                            : "text-muted-foreground hover:text-foreground"
                                        }`}
                                      >
                                        {section}
                                        {active && <ArrowRight aria-hidden="true" className="h-3.5 w-3.5 text-clay" />}
                                      </button>
                                    );
                                  })}
                                </div>
                              </div>

                              <div className="p-3">
                                <p className={`${eyebrow} px-2.5 pb-2 pt-1`}>{activeSection}</p>
                                <div className="flex flex-col gap-0.5">
                                  {servicesDropdown[activeSection].map(({ label, desc, icon, to }) => (
                                    <Link
                                      key={label}
                                      to={to}
                                      onClick={closeMenus}
                                      className="group flex items-start gap-3 rounded-xl p-2.5 transition-colors duration-200 hover:bg-cream-deep"
                                    >
                                      <span className={iconChip}>
                                        <img src={icon} alt="" className="h-4 w-4 object-contain" />
                                      </span>
                                      <span className="min-w-0">
                                        <span className="block text-[14px] font-semibold leading-snug text-foreground">{label}</span>
                                        <span className="mt-0.5 block text-[12.5px] leading-snug text-muted-foreground">{desc}</span>
                                      </span>
                                    </Link>
                                  ))}
                                </div>
                                <div className="mt-2 flex items-center justify-between border-t border-border px-2.5 pt-2.5 text-[12.5px]">
                                  <span className="text-muted-foreground">Not sure?</span>
                                  <Link to="/contact-us" onClick={closeMenus} className="font-semibold text-clay hover:underline">
                                    Talk to an expert →
                                  </Link>
                                </div>
                              </div>
                            </div>
                          ) : (
                            <div className="p-3">
                              <p className={`${eyebrow} px-2.5 pb-2 pt-1`}>Our Solutions</p>
                              <div className="flex flex-col gap-0.5">
                                {solutionsDropdown.map(({ label, desc, icon, to }) => (
                                  <Link
                                    key={label}
                                    to={to}
                                    onClick={closeMenus}
                                    className="group flex items-start gap-3 rounded-xl p-2.5 transition-colors duration-200 hover:bg-cream-deep"
                                  >
                                    <span className={iconChip}>
                                      <img src={icon} alt="" className="h-4 w-4 object-contain" />
                                    </span>
                                    <span className="min-w-0">
                                      <span className="block text-[14px] font-semibold leading-snug text-foreground">{label}</span>
                                      <span className="mt-0.5 block text-[12.5px] leading-snug text-muted-foreground">{desc}</span>
                                    </span>
                                  </Link>
                                ))}
                              </div>
                              <div className="mt-2 border-t border-border px-2.5 pt-2.5 text-[12.5px]">
                                <Link to="/contact-us" onClick={closeMenus} className="font-semibold text-clay hover:underline">
                                  Request a demo →
                                </Link>
                              </div>
                            </div>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          {/* Right cluster: theme toggle, desktop CTA, mobile menu button */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setTheme(isDark ? "light" : "dark")}
              aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full text-foreground/80 transition-colors duration-200 hover:bg-foreground/[0.06] hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {mounted ? (
                isDark ? (
                  <Sun aria-hidden="true" className="h-[18px] w-[18px]" />
                ) : (
                  <Moon aria-hidden="true" className="h-[18px] w-[18px]" />
                )
              ) : (
                <span aria-hidden="true" className="h-[18px] w-[18px]" />
              )}
            </button>

            <Link
              to="/contact-us"
              className="hidden h-11 items-center rounded-full bg-primary px-5 text-[14px] font-medium text-primary-foreground shadow-primary transition-all duration-300 hover:-translate-y-px hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background lg:inline-flex"
            >
              Get Started
            </Link>

            <button
              type="button"
              onClick={() => setIsMenuOpen((open) => !open)}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-menu"
              aria-label={isMenuOpen ? "Close menu" : "Open menu"}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full text-foreground transition-colors duration-200 hover:bg-foreground/[0.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring lg:hidden"
            >
              {isMenuOpen ? <X aria-hidden="true" className="h-6 w-6" /> : <Menu aria-hidden="true" className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile sheet: rendered outside the nav so its fixed positioning is not affected by the nav's backdrop blur */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            id="mobile-menu"
            key="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.2 }}
            className="fixed inset-x-0 bottom-0 top-16 z-40 overflow-y-auto overscroll-contain bg-background lg:hidden"
          >
            <div className="mx-auto max-w-md px-4 pb-10 pt-4 sm:px-6">
              <ul className="divide-y divide-border border-y border-border">
                {navItems.map((item) => {
                  if (!item.hasDropdown) {
                    return (
                      <li key={item.label}>
                        <Link
                          to={item.to ?? "/"}
                          onClick={() => setIsMenuOpen(false)}
                          className="flex min-h-[56px] items-center font-display text-[22px] text-foreground transition-colors hover:text-clay"
                        >
                          {item.label}
                        </Link>
                      </li>
                    );
                  }

                  const open = mobileOpenGroup === item.label;
                  return (
                    <li key={item.label}>
                      <button
                        type="button"
                        aria-expanded={open}
                        onClick={() => setMobileOpenGroup(open ? null : item.label)}
                        className="flex min-h-[56px] w-full items-center justify-between font-display text-[22px] text-foreground"
                      >
                        {item.label}
                        <ChevronDown
                          aria-hidden="true"
                          className={`h-5 w-5 text-muted-foreground transition-transform duration-300 ${open ? "rotate-180" : ""}`}
                        />
                      </button>

                      {open && (
                        <div className="pb-4">
                          {item.label === "Services"
                            ? Object.entries(servicesDropdown).map(([section, links]) => (
                                <div key={section} className="mb-4">
                                  <p className={`${eyebrow} pt-1`}>{section}</p>
                                  <ul className="mt-1 flex flex-col">
                                    {links.map(({ label, to }) => (
                                      <li key={label}>
                                        <Link
                                          to={to}
                                          onClick={closeMenus}
                                          className="flex min-h-[44px] items-center text-[15px] text-foreground/85 transition-colors hover:text-clay"
                                        >
                                          {label}
                                        </Link>
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              ))
                            : (
                                <div className="mb-2">
                                  <p className={`${eyebrow} pt-1`}>Our Solutions</p>
                                  <ul className="mt-1 flex flex-col">
                                    {solutionsDropdown.map(({ label, to }) => (
                                      <li key={label}>
                                        <Link
                                          to={to}
                                          onClick={closeMenus}
                                          className="flex min-h-[44px] items-center text-[15px] text-foreground/85 transition-colors hover:text-clay"
                                        >
                                          {label}
                                        </Link>
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              )}
                        </div>
                      )}
                    </li>
                  );
                })}
              </ul>

              <Link
                to="/contact-us"
                onClick={() => setIsMenuOpen(false)}
                className="mt-8 flex h-12 w-full items-center justify-center rounded-full bg-primary text-[15px] font-medium text-primary-foreground shadow-primary transition-opacity hover:opacity-90"
              >
                Get Started
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navigation;
