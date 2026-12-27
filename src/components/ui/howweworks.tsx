import React from "react";
import {
    Search,
    GraduationCap,
    ShieldCheck,
    Rocket,
} from "lucide-react";
import { motion, MotionConfig } from "framer-motion";

const heroItems = [
    {
        title: "HUNT",
        subtitle: "See threats before they strike",
        desc: [
            "Smart human-risk scans",
            "AI-driven social engineering simulations",
            "Precision insight into where attackers target",
            "Human-behavior vulnerability mapping",
        ],
        result: "Eyes open to every hidden weakness.",
        icon: Search,
    },
    {
        title: "EDUCATE",
        subtitle: "Turn knowledge into intuition",
        desc: [
            "Engaging micro-lessons in real workflow environments",
            "Instant feedback after risky behaviors",
            "Phishing, smishing & social manipulation mastery",
            "Motivational gamified learning experiences",
        ],
        result: "People who instinctively stop threats.",
        icon: GraduationCap,
    },
    {
        title: "REINFORCE",
        subtitle: "Embed defense into daily habits",
        desc: [
            "Automated safety prompts and coaching",
            "Policy guardrails for secure decision-making",
            "Secure collaboration & messaging guidance",
            "Scalable behavioral reinforcement systems",
        ],
        result: "Human firewalls that block the breach.",
        icon: ShieldCheck,
    },
    {
        title: "OPTIMIZE",
        subtitle: "Evolve from reactive to resilient",
        desc: [
            "Skills progression and workforce certification",
            "Leadership analytics & security dashboards",
            "Culture transformation pathways",
            "Continuous improvement for future threats",
        ],
        result: "An ever-advancing defense culture.",
        icon: Rocket,
    },
];

export default function HEROModel() {
    return (
        <MotionConfig reducedMotion="user">
            <section className="relative bg-ivory py-20 lg:py-28">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">

                    {/* Label + heading */}
                    <motion.div
                        className="max-w-3xl"
                        initial={{ opacity: 0, y: 24 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                    >
                        <span className="inline-flex items-center gap-2 text-terracotta text-[11px] font-semibold tracking-[0.18em] uppercase mb-4">
                            <span className="w-1.5 h-1.5 rounded-full bg-terracotta" />
                            How We Work
                        </span>
                        <h2 className="font-serif text-charcoal text-[2rem] leading-[1.1] sm:text-5xl lg:text-[3.5rem] tracking-[-0.02em]">
                            The <span className="text-terracotta italic">HERO</span> Model — Hunt, Educate, Reinforce, Optimize
                        </h2>
                    </motion.div>

                    {/* Framework pill */}
                    <motion.div
                        className="mt-10 lg:mt-12 flex"
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <h3 className="inline-flex items-center rounded-full border border-softgrey bg-white px-4 py-1.5 text-[13px] font-medium text-charcoal/70 shadow-sm">
                            H–E–R–O Framework
                        </h3>
                    </motion.div>

                    {/* Numbered process */}
                    <ol className="mt-10 lg:mt-14 grid gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-6">
                        {heroItems.map((item, idx) => {
                            const Icon = item.icon;
                            return (
                                <motion.li
                                    key={item.title}
                                    initial={{ opacity: 0, y: 24 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true, amount: 0.2 }}
                                    transition={{ delay: idx * 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                                    className="relative flex flex-col border-t border-softgrey pt-8 lg:pr-4"
                                >
                                    {/* Timeline node on the rule */}
                                    <span
                                        aria-hidden="true"
                                        className="absolute -top-[5px] left-0 h-2.5 w-2.5 rounded-full bg-terracotta ring-4 ring-ivory"
                                    />

                                    <div className="flex items-center justify-between">
                                        <span className="font-serif text-sm font-medium text-charcoal/70 tabular-nums">
                                            {String(idx + 1).padStart(2, "0")}
                                        </span>
                                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-terracotta/10 text-terracotta">
                                            <Icon className="h-5 w-5" aria-hidden="true" />
                                        </div>
                                    </div>

                                    <h4 className="font-serif text-charcoal text-[1.75rem] leading-none tracking-[0.02em] mt-6">
                                        {item.title}
                                    </h4>

                                    <p className="text-charcoal text-[15px] font-medium mt-3">
                                        {item.subtitle}
                                    </p>

                                    <ul className="mt-5 space-y-2.5">
                                        {item.desc.map((point) => (
                                            <li key={point} className="flex items-start gap-2.5 text-[14px] leading-relaxed text-charcoal/70">
                                                <span className="mt-[9px] h-1 w-1 flex-shrink-0 rounded-full bg-terracotta" />
                                                <span>{point}</span>
                                            </li>
                                        ))}
                                    </ul>

                                    <p className="mt-auto pt-6 font-serif italic text-[1.05rem] text-charcoal">
                                        {item.result}
                                    </p>
                                </motion.li>
                            );
                        })}
                    </ol>

                    {/* Closing statement */}
                    <motion.figure
                        className="mt-16 lg:mt-20 max-w-3xl rounded-xl bg-cream px-6 py-7 sm:px-8 sm:py-8"
                        initial={{ opacity: 0, y: 16 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.4 }}
                        transition={{ duration: 0.6 }}
                    >
                        <p className="text-charcoal/70 text-base sm:text-lg leading-relaxed">
                            Serenyax believes every individual can become a{" "}
                            <span className="font-semibold text-charcoal">Human HERO</span> against
                            cyber threats. Our framework strengthens instinct, boosts decision-making,
                            and builds a powerful, lasting culture of defense.
                        </p>
                    </motion.figure>
                </div>
            </section>
        </MotionConfig>
    );
}
