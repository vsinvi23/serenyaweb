import React from "react";
import { motion, MotionConfig } from "framer-motion";

const industries = [
  "BFSI",
  "Healthcare",
  "Government",
  "Manufacturing",
  "Technology",
  "Critical Infrastructure",
];

const TrustStrip = () => (
  <MotionConfig reducedMotion="user">
    <section className="bg-background border-b border-border">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.6 }}
        className="container mx-auto px-4 sm:px-6 lg:px-8 py-7"
      >
        <div className="flex flex-col items-center gap-4 lg:flex-row lg:justify-between lg:gap-8">
          <span className="text-muted-foreground text-[11px] font-medium tracking-[0.18em] uppercase whitespace-nowrap">
            Trusted in
          </span>

          <ul className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2 sm:gap-x-5">
            {industries.map((industry, i) => (
              <React.Fragment key={industry}>
                {i > 0 && <li aria-hidden="true" className="hidden sm:block h-4 w-px bg-border" />}
                <li className="text-ink-soft text-sm font-medium min-h-11 inline-flex items-center px-2 transition-colors duration-200 hover:text-clay">
                  {industry}
                </li>
              </React.Fragment>
            ))}
          </ul>
        </div>
      </motion.div>
    </section>
  </MotionConfig>
);

export default TrustStrip;
