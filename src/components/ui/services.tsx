import React from "react";
import {
  Cloud,
  Shield,
  Cog,
  Database,
  Monitor,
  Zap,
  ArrowRight,
  Lock,
  ShieldAlert,
} from "lucide-react";
import { Link } from "react-router-dom";
import { motion, MotionConfig } from "framer-motion";

const services = [
  {
    id: "asm",
    icon: Cloud,
    title: "Attack Surface Management",
    description:
      "Gain complete visibility and control over your dynamic threat landscape through continuous discovery, real-time monitoring, and proactive remediation of critical risks across your attack surface.",
    badge: null,
  },
  {
    id: "vulnerability-management",
    icon: Shield,
    title: "Vulnerability Management",
    description:
      "Continuously detect and prioritize vulnerabilities across your cloud, on-premises, and development environments to minimize exposure and reduce remediation time.",
    badge: null,
  },
  {
    id: "cyber-threat-intelligence",
    icon: Cog,
    title: "Cyber Threat Intelligence",
    description:
      "Strengthen decision-making with actionable intelligence that links vulnerabilities to real-world exploits and emerging adversary behaviors.",
    badge: null,
  },
  {
    id: "attack-path-mapping",
    icon: Database,
    title: "Attack Path Mapping",
    description:
      "Visualize how attackers could chain vulnerabilities across systems to compromise key assets, enabling faster and more targeted defense strategies.",
    badge: null,
  },
  {
    id: "continuous-penetration-testing",
    icon: Monitor,
    title: "Continuous Penetration Testing",
    description:
      "Regularly assess the effectiveness of your defenses through ongoing, real-world attack simulations that uncover gaps before adversaries do.",
    badge: null,
  },
  {
    id: "breach-attack-simulation",
    icon: Zap,
    title: "Breach & Attack Simulation",
    description:
      "Validate your detection and response capabilities with automated, controlled simulations that reveal weaknesses and enhance readiness.",
    badge: null,
  },
  {
    id: "xyberguard-dlp",
    icon: ShieldAlert,
    title: "Xyberguard-DLP",
    description:
      "Enterprise-grade data loss prevention across 11 monitoring channels — USB, email, clipboard, cloud, network, OCR and more. Detects 50+ sensitive data types with 93% accuracy. Native India DPDP Act 2023 compliance.",
    badge: "Solution",
  },
  {
    id: "CertAxis",
    icon: Lock,
    title: "Xyberguard-CLM",
    description:
      "Centralized PKI certificate lifecycle management with automated renewal, multi-CA integration, and compliance reporting. Eliminate certificate-related outages and maintain continuous cryptographic trust.",
    badge: "Solution",
  },
];

const Services = () => {
  return (
    <MotionConfig reducedMotion="user">
      <section id="services" className="relative bg-background py-20 lg:py-28">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <motion.div
            className="mb-12 lg:mb-16 max-w-3xl"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="text-clay text-[11px] font-semibold tracking-[0.18em] uppercase mb-4">
              Our Platform
            </p>
            <h2 className="font-display text-foreground text-[2rem] leading-[1.1] sm:text-5xl lg:text-[3.5rem] tracking-[-0.02em]">
              Advanced Cybersecurity Solutions
            </h2>
            <p className="text-ink-soft text-base sm:text-lg leading-relaxed mt-5 max-w-xl">
              End-to-end visibility into your threat landscape — from discovery to remediation.
            </p>
          </motion.div>

          {/* Cards grid */}
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ delay: (index % 3) * 0.08, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full"
                >
                  <article className="group flex h-full flex-col rounded-xl border border-border bg-card p-6 shadow-card transition-[transform,box-shadow] duration-300 ease-out hover:-translate-y-1 hover:shadow-[var(--shadow-elegant)] motion-reduce:transition-none motion-reduce:hover:translate-y-0">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-clay-soft text-clay">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      {service.badge && (
                        <span className="rounded-full border border-clay/30 bg-clay-soft px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-clay">
                          {service.badge}
                        </span>
                      )}
                    </div>

                    <h3 className="font-display text-foreground text-xl sm:text-[1.35rem] leading-snug mt-6">
                      {service.title}
                    </h3>

                    <p className="text-ink-soft text-[15px] leading-relaxed mt-3 flex-grow">
                      {service.description}
                    </p>

                    <Link
                      to={`/${service.id}`}
                      className="mt-6 inline-flex min-h-11 w-fit items-center gap-1.5 text-sm font-medium text-foreground transition-colors duration-200 hover:text-clay"
                    >
                      View More
                      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transform-none" aria-hidden="true" />
                    </Link>
                  </article>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </MotionConfig>
  );
};

export default Services;
