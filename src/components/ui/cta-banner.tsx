import React from "react";
import { ArrowRight } from "lucide-react";
import { motion, MotionConfig } from "framer-motion";
import { Link } from "react-router-dom";

const CTABanner = () => {
  return (
    <MotionConfig reducedMotion="user">
      <section className="relative overflow-hidden bg-primary text-primary-foreground">
        {/* Quiet clay glow in the corner */}
        <div className="pointer-events-none absolute -top-40 -right-40 h-[28rem] w-[28rem] rounded-full bg-clay/20 blur-3xl" aria-hidden="true" />

        <div className="container relative mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-24 lg:py-28">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto max-w-4xl text-center"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-primary-foreground/20 px-3.5 py-1.5 mb-8">
              <span className="h-1.5 w-1.5 rounded-full bg-clay" />
              <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-primary-foreground/75">
                Start Your Journey
              </span>
            </span>

            <h2 className="font-display text-[2.25rem] leading-[1.08] tracking-[-0.02em] sm:text-5xl lg:text-6xl">
              See your exposure{" "}
              <span className="italic text-clay">before attackers do</span>
            </h2>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-primary-foreground/70 sm:text-lg">
              Start with a comprehensive security assessment tailored to your environment.
              Identify, prioritize, and remediate — before threats become incidents.
            </p>

            <div className="mt-10 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center sm:gap-4">
              <Link
                to="/contact-us"
                className="group inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-primary-foreground px-6 py-3 text-[15px] font-medium text-primary transition-transform duration-200 hover:-translate-y-0.5 motion-reduce:hover:translate-y-0"
              >
                Request Assessment
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
              </Link>

              <Link
                to="/contact-us"
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-primary-foreground/30 px-6 py-3 text-[15px] font-medium text-primary-foreground transition-colors duration-200 hover:border-primary-foreground/60 hover:bg-primary-foreground/5"
              >
                Contact Us
              </Link>
            </div>

            <p className="mt-10 text-xs tracking-wide text-primary-foreground/55">
              No commitment required · Free initial consultation · Tailored to your stack
            </p>
          </motion.div>
        </div>
      </section>
    </MotionConfig>
  );
};

export default CTABanner;
