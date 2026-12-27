import { Mail, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

import logoLight from "@/assets/images/logolight-footer.png";
import internet from "@/assets/images/internet.png";
import AIicon from "@/assets/images/artificial-intelligence.png";
import networkIcon from "@/assets/images/teamwork.png";
import codeReviewIcon from "@/assets/images/code.png";
import ApplicationIcon from "@/assets/images/app-store.png";
import cloudIcon from "@/assets/images/cloud-computing.png";
import asmIcon from "@/assets/images/security-shield.png";
import redTeamIcon from "@/assets/images/hacker.png";
import solutionIcon from "@/assets/images/digital-certificate.png";

// Services grouped the same way as the navigation dropdown (same routes)
const serviceGroups = [
  {
    title: "Pentest",
    links: [
      { label: "Web Applications Pentest", icon: internet, to: "/application-security/pentest" },
      { label: "AI & ML Pentest", icon: AIicon, to: "/ai-ml-penetration-testing" },
      { label: "Network Pentest", icon: networkIcon, to: "/NetworkPentest/pentest" },
    ],
  },
  {
    title: "App Security",
    links: [
      { label: "Secure Code Review", icon: codeReviewIcon, to: "/secure-code-review" },
      { label: "Dynamic Application Security Testing", icon: ApplicationIcon, to: "/dast" },
    ],
  },
  {
    title: "Network & Cloud Security",
    links: [
      { label: "Cloud Configuration Review", icon: cloudIcon, to: "/cloud-security-review" },
      { label: "Attack Surface Management", icon: asmIcon, to: "/asm" },
    ],
  },
  {
    title: "InfoSec & SOC",
    links: [
      { label: "Red Teaming", icon: redTeamIcon, to: "/red-teaming" },
      { label: "Digital Risk Assessment", icon: internet, to: "/digital-risk-assessment" },
    ],
  },
];

const solutionLinks = [
  { label: "Xyberguard-CLM", icon: solutionIcon, to: "/CertAxis" },
  { label: "Xyberguard-DLP", icon: asmIcon, to: "/xyberguard-dlp" },
];

const companyLinks = [
  { label: "About Us", to: "/about" },
  { label: "Contact", to: "/contact-us" },
];

const legalLinks = [
  { label: "Privacy Policy", to: "/privacy-policy" },
  { label: "Terms and Conditions", to: "/terms-and-conditions" },
];

const headingClass = "text-[11px] font-semibold uppercase tracking-[0.14em] text-white/50";
const linkClass =
  "group flex items-center gap-3 text-[15px] text-white/80 transition-colors duration-200 hover:text-clay focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay rounded-sm";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      className="relative overflow-hidden text-[hsl(48_33%_96%)]"
      style={{ backgroundColor: "hsl(60 3% 8%)" }}
    >
      {/* Faint grid texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.12]"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(255,255,255,0.08) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255,255,255,0.08) 1px, transparent 1px)
          `,
          backgroundSize: "100px 60px",
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 pb-8 pt-16 sm:px-6 lg:px-8 lg:pt-20">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
          {/* Brand */}
          <div className="flex flex-col items-start lg:col-span-4">
            <img
              src={logoLight}
              alt="SerenyaX Logo"
              className="h-12 w-auto transition-transform duration-500 hover:scale-[1.03]"
            />
            <p className="mt-6 max-w-sm font-display text-[22px] leading-snug text-[hsl(48_33%_96%)]">
              Transforming security through innovation.
            </p>
            <p className="mt-3 max-w-sm text-[15px] leading-relaxed text-white/65">
              Your partner in digital trust and protection.
            </p>
            <a
              href="mailto:info@serenyax.com"
              className="mt-8 inline-flex items-center gap-2.5 rounded-sm text-[15px] text-white/80 transition-colors duration-200 hover:text-clay focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay"
            >
              <Mail aria-hidden="true" className="h-4 w-4 text-clay" />
              info@serenyax.com
            </a>
          </div>

          {/* Services */}
          <div className="lg:col-span-5">
            <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2">
              {serviceGroups.map((group) => (
                <div key={group.title}>
                  <h3 className={headingClass}>{group.title}</h3>
                  <ul className="mt-4 space-y-3">
                    {group.links.map(({ label, icon, to }) => (
                      <li key={label}>
                        <Link to={to} className={linkClass}>
                          <img
                            src={icon}
                            alt=""
                            className="h-5 w-5 flex-shrink-0 object-contain opacity-80 transition-opacity duration-300 group-hover:opacity-100"
                          />
                          <span>{label}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Solutions + Company */}
          <div className="grid gap-10 sm:grid-cols-2 lg:col-span-3 lg:grid-cols-1">
            <div>
              <h3 className={headingClass}>Solutions</h3>
              <ul className="mt-4 space-y-3">
                {solutionLinks.map(({ label, icon, to }) => (
                  <li key={label}>
                    <Link to={to} className={linkClass}>
                      <img
                        src={icon}
                        alt=""
                        className="h-5 w-5 flex-shrink-0 object-contain opacity-80 transition-opacity duration-300 group-hover:opacity-100"
                      />
                      <span>{label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className={headingClass}>Company</h3>
              <ul className="mt-4 space-y-3">
                {companyLinks.map(({ label, to }) => (
                  <li key={label}>
                    <Link to={to} className={linkClass}>
                      <ArrowRight
                        aria-hidden="true"
                        className="h-3.5 w-3.5 -ml-0.5 opacity-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:opacity-100"
                      />
                      <span>{label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Divider + legal row */}
        <div className="mt-16 flex flex-col-reverse gap-6 border-t border-white/10 pt-8 md:flex-row md:items-center md:justify-between">
          <p className="text-[13px] text-white/60">
            © {currentYear} SerenyaX. All rights reserved.
          </p>
          <nav aria-label="Legal" className="flex flex-wrap gap-x-6 gap-y-2">
            {legalLinks.map(({ label, to }) => (
              <Link
                key={label}
                to={to}
                className="rounded-sm text-[13px] text-white/60 transition-colors duration-200 hover:text-clay focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay"
              >
                {label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
