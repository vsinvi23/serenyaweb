import { ArrowRight, Eye, Radar, Cpu, Network, MessageSquare } from "lucide-react";
import { motion, Variants } from "framer-motion";
import React from "react";
import { Shield } from "lucide-react";
import cyberImage from "../assets/images/ai.png";
import servicesImage from "@/assets/images/attacksrfacemanagement.jpg";
import { useNavigate } from "react-router-dom";

const fadeInLeft: Variants = {
    hidden: { opacity: 0, x: -24 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.6 } }
};

const fadeInRight: Variants = {
    hidden: { opacity: 0, x: 24 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.6 } }
};

const fadeUp: Variants = {
    hidden: { opacity: 0, y: 16 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const cardHover: Variants = {
    rest: { scale: 1 },
    hover: { scale: 1.01, transition: { type: "spring", stiffness: 220 } }
};

const features = [
    {
        icon: <Eye className="h-6 w-6 text-olive" />,
        title: "Detect Hidden Assets and Shadow IT",
        description:
            "Reveal unmanaged and forgotten assets across your digital ecosystem. Gain complete visibility into cloud instances, domains, and endpoints before attackers can exploit them.",
    },
    {
        icon: <Shield className="h-6 w-6 text-olive" />,
        title: "Minimize Attack Windows Early",
        description:
            "Identify misconfigurations and vulnerabilities before they become entry points. Guided remediation workflows enable faster, more effective response.",
    },
    {
        icon: <Radar className="h-6 w-6 text-olive" />,
        title: "Comprehensive Security Visibility",
        description:
            "Monitor every layer — from on-prem to multi-cloud — through a unified platform. Track vulnerabilities across networks, APIs, and third-party systems with clarity and precision.",
    },
    {
        icon: <Cpu className="h-6 w-6 text-olive" />,
        title: "Focus on What Truly Matters",
        description:
            "Leverage intelligent automation and dynamic risk scoring to eliminate noise and focus your team’s efforts on the highest-impact vulnerabilities.",
    },
    {
        icon: <Network className="h-6 w-6 text-olive" />,
        title: "Advanced Attack Surface Intelligence",
        description:
            "Harness an AI-driven platform that learns from emerging attack patterns to deliver predictive insights, early warnings, and proactive defense strategies.",
    },
];

const AttackSurfaceMgmt: React.FC = () => {
    const navigate = useNavigate();
    const handleClick = () => {
      navigate("/contact-us");
    };
    return (
        <div className="min-h-screen bg-ivory text-charcoal">
            {/* HERO */}
            <section
                className="relative min-h-[62vh] flex items-center justify-center overflow-hidden pt-40 pb-10 transition-colors duration-500"
                style={{
                    backgroundImage: `url(${servicesImage})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    backgroundRepeat: "no-repeat",
                }}
            >
                {/* Light overlay for contrast */}
                <div className="absolute inset-0 bg-ivory/85"></div>

                {/* Content */}
                <div className="relative z-10 flex flex-col items-center text-center px-4 sm:px-6">
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        variants={fadeInLeft}
                        className="space-y-3 sm:space-y-3 flex flex-col items-center justify-center text-center"
                    >
                        {/* Header */}
                        <h1
                            className="font-serif font-normal leading-tight text-charcoal whitespace-normal max-w-4xl text-2xl sm:text-4xl md:text-5xl lg:text-[55px] md:whitespace-nowrap md:flex md:flex-col md:items-center"
                            style={{
                                fontWeight: 400,
                                lineHeight: "1.1",
                            }}
                        >
                            Comprehensive Attack Surface Visibility
                        </h1>

                        {/* Paragraph */}
                        <p
                            className="max-w-4xl mx-auto font-sans text-charcoal/70 text-sm sm:text-lg md:text-xl lg:text-2xl"
                            style={{
                                fontWeight: 300,
                                lineHeight: "1.5",
                            }}
                        >
                            Gain real-time visibility into your digital footprint with continuous asset discovery, vulnerability detection, and threat insights across cloud, APIs, and web applications.
                        </p>

                        {/* Button */}
                        <motion.button
                            onClick={handleClick}
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            className="relative flex items-center justify-center gap-3 min-h-[44px] rounded-full px-5 sm:px-6 py-2.5 sm:py-3 font-semibold text-ivory text-sm sm:text-base border border-terracotta bg-terracotta overflow-hidden group transition-all"
                        >
                            <span className="absolute inset-0 bg-charcoal scale-x-0 group-hover:scale-x-100 origin-right transition-transform duration-300 ease-out" />
                            <span className="relative z-10">Get In Touch</span>
                            <div className="relative z-10 bg-ivory/20 rounded-full p-1.5 transition-transform duration-300 group-hover:scale-110">
                                <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 text-ivory" />
                            </div>
                        </motion.button>
                    </motion.div>
                </div>
            </section>

            <section className="w-full bg-ivory text-charcoal py-12 sm:py-16 md:py-24">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-center gap-8 sm:gap-12">
                    {/* Left - Image */}
                    <div className="w-full md:w-1/2">
                        <img
                            src={cyberImage}
                            alt="Cyber threat visualization"
                            className="rounded-2xl shadow-sm w-full h-auto"
                        />
                    </div>

                    {/* Right - Content */}
                    <div className="w-full md:w-1/2">
                        <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-normal leading-tight mb-4 sm:mb-6 text-charcoal">
                            Illuminate the Blind Spots in Your Digital Landscape
                        </h2>
                        <p className="font-sans text-charcoal/80 text-base sm:text-lg leading-relaxed mb-6 sm:mb-8">
                            Where visibility ends, attacks begin. We expose hidden risks across your digital footprint before adversaries can exploit them.
                        </p>
                        <button onClick={handleClick} className="min-h-[44px] bg-terracotta text-ivory hover:bg-charcoal transition-colors px-4 sm:px-6 py-2 sm:py-3 text-base sm:text-lg font-semibold rounded-lg shadow-sm">
                            Explore Free Demo →
                        </button>
                    </div>
                </div>
            </section>

            <section className="w-full bg-cream text-charcoal py-12 sm:py-16 md:py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center">
                    <h2
                        className="font-serif text-2xl sm:text-3xl md:text-4xl lg:text-[40px] font-normal text-charcoal mb-4"
                    >
                        Manage Your Attack Surface <br /> Like a Hacker Would
                    </h2>
                    <p
                        className="font-sans max-w-3xl mx-auto mb-8 sm:mb-12 md:mb-16 text-sm sm:text-base md:text-lg text-charcoal/70"
                        style={{
                            fontWeight: 400,
                            lineHeight: "1.75",
                        }}
                    >
                        Continuously map your digital footprint to detect, prioritize, and respond to threats — before they turn into breaches.
                    </p>

                    {/* Cards Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 justify-center">
                        {features.map((feature, index) => (
                            <div
                                key={index}
                                className="bg-white shadow-sm rounded-2xl p-6 sm:p-8 text-left border border-softgrey hover:shadow-md hover:-translate-y-0.5 transition-all duration-300"
                            >
                                {/* Icon and Title in One Line */}
                                <div className="flex items-center gap-3 sm:gap-4 mb-4">
                                    <div className="flex items-center justify-center w-10 sm:w-12 h-10 sm:h-12 rounded-xl bg-olive/15">
                                        {feature.icon}
                                    </div>
                                    <h3
                                        className="font-serif font-medium text-charcoal text-[16px] sm:text-[18px]"
                                    >
                                        {feature.title}
                                    </h3>
                                </div>

                                <p
                                    className="font-sans text-charcoal/70 text-[14px] sm:text-[15px]"
                                    style={{
                                        fontWeight: 400,
                                        fontStyle: "normal",
                                    }}
                                >
                                    {feature.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="w-full bg-ivory text-charcoal py-12 sm:py-16 md:py-24">
                <div className="max-w-7xl mx-auto px-4 sm:px-6">
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        variants={fadeUp}
                        className="bg-charcoal border border-charcoal rounded-2xl p-8 sm:p-12 shadow-sm text-center text-ivory"
                    >
                        {/* Icon */}
                        <div className="flex justify-center mb-4 sm:mb-6">
                            <div className="bg-terracotta/20 p-3 sm:p-4 rounded-full">
                                <MessageSquare className="h-6 sm:h-8 w-6 sm:w-8 text-terracotta" />
                            </div>
                        </div>

                        {/* Heading */}
                        <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-normal mb-4">
                            Ready to Secure Your Web Applications?
                        </h2>

                        {/* Subtext */}
                        <p className="font-sans text-ivory/80 mb-8 sm:mb-10 text-base sm:text-lg max-w-2xl mx-auto">
                            Partner with us for a comprehensive security assessment and stay ahead of evolving cyber threats.
                        </p>

                        {/* CTA Button */}
                        <div className="flex justify-center">
                            <button onClick={handleClick}
                                className="relative flex items-center justify-center gap-3 min-h-[44px] rounded-full px-6 py-3 font-semibold text-ivory text-sm sm:text-base border border-terracotta bg-terracotta overflow-hidden group transition-all"
                            >
                                {/* Hover fill animation */}
                                <span className="absolute inset-0 bg-ivory scale-x-0 group-hover:scale-x-100 origin-right transition-transform duration-300 ease-out"></span>

                                {/* Text */}
                                <span className="relative z-10 group-hover:text-charcoal transition-colors duration-300">Get In Touch</span>

                                {/* Right circular icon */}
                                <div className="relative z-10 bg-ivory/20 rounded-full p-1.5 transition-transform duration-300 group-hover:scale-110">
                                    <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 text-ivory group-hover:text-charcoal transition-colors duration-300" />
                                </div>
                            </button>
                        </div>
                    </motion.div>
                </div>
            </section>


        </div>
    );
};

export default AttackSurfaceMgmt;
