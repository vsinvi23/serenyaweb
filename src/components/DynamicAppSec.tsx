import { ArrowRight, } from "lucide-react";
import { motion, Variants } from "framer-motion";
import servicesImage from "@/assets/images/dynamic-application testing.jpg";
import React from "react";
import { ShieldCheck, Target, Search, Zap } from "lucide-react";
import { MethodologyStep } from "./MethodologyStep";
import { useNavigate } from "react-router-dom";

const fadeInLeft: Variants = {
    hidden: { opacity: 0, x: -50 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.8 } }
};

const fadeInRight: Variants = {
    hidden: { opacity: 0, x: 50 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.8 } }
};

const fadeUp: Variants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8 } }
};

const cardHover: Variants = {
    rest: { scale: 1 },
    hover: { scale: 1.03, transition: { type: "spring", stiffness: 220 } }
};


const processSteps = [
    {
        id: 1,
        title: "Unified Testing Platform",
        description:
            "Manage automated scans and expert-led penetration tests from a single platform — consolidating all results for a complete view of your security posture.",
        icon: ShieldCheck,
    },
    {
        id: 2,
        title: "Continuous Scanning",
        description:
            "Schedule recurring DAST scans across critical applications and APIs to detect vulnerabilities early and maintain ongoing protection throughout the SDLC.",
        icon: Search,
    },
    {
        id: 3,
        title: "Expert Analysis",
        description:
            "Augment automated findings with human expertise to uncover complex issues, validate risks, and eliminate false positives.",
        icon: Target,
    },
    {
        id: 4,
        title: "Streamlined Remediation",
        description:
            "Centralize and prioritize vulnerabilities in one place, accelerating remediation and minimizing development slowdowns.",
        icon: Zap,
    },
];


const DynamicAppSec: React.FC = () => {
    const navigate = useNavigate();
    const handleClick = () => {
        navigate("/contact-us");
    };
    return (
        <div className="min-h-screen bg-ivory text-charcoal overflow-x-hidden">
            <section
                className="relative min-h-[62vh] flex items-center justify-center overflow-hidden pt-40 pb-10 transition-colors duration-500"
                style={{
                    backgroundImage: `url(${servicesImage})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    backgroundRepeat: "no-repeat",
                }}
            >
                {/* Overlay */}
                <div className="absolute inset-0 bg-charcoal/60"></div>

                {/* Content */}
                <div className="relative z-10 flex flex-col items-center text-center px-6">
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        variants={fadeInLeft}
                        className="space-y-4 flex flex-col items-center justify-center text-center"
                    >
                        {/* Header */}
                        <h1
                            className="font-serif font-normal leading-tight max-w-4xl text-ivory text-xl sm:text-5xl md:text-[42px] md:leading-[1.1]"
                            style={{ fontWeight: 400 }}
                        >
                            Continuous Security Testing for Stronger{" "}
                            <span className="text-ivory">Apps</span>
                        </h1>

                        {/* Paragraph */}
                        <p
                            className="max-w-3xl mx-auto font-sans text-ivory/90 text-[14px] sm:text-lg md:text-[20px] leading-relaxed"
                            style={{ fontWeight: 300 }}
                        >
                            Catch hidden flaws early with intelligent, continuous testing for your web apps and APIs.
                        </p>

                        {/* Button */}
                        <motion.button
                            onClick={handleClick}
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            className="relative flex items-center justify-center gap-3 rounded-full min-h-[44px] px-5 sm:px-6 py-2.5 sm:py-3 font-semibold font-sans text-ivory text-sm sm:text-base bg-terracotta border border-terracotta shadow-sm overflow-hidden group transition-colors"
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

            <section
                className="relative w-full px-6 sm:px-8 py-24 overflow-hidden transition-colors duration-500 bg-cream"
            >
                {/* Decorative soft circles */}
                <div className="absolute -top-32 -left-32 w-72 h-72 bg-olive/10 rounded-full blur-3xl motion-safe:animate-pulse"></div>

                <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-mutedblue/10 rounded-full blur-3xl motion-safe:animate-pulse"></div>

                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    viewport={{ once: true }}
                    className="relative z-10 container mx-auto max-w-6xl text-center px-4 sm:px-0"
                >
                    {/* Subtitle */}
                    <div
                        className="text-base sm:text-lg md:text-xl font-semibold font-sans text-terracotta
                 mb-4 uppercase tracking-widest"
                    >
                        DYNAMIC APPLICATION SECURITY TESTING (DAST)
                    </div>

                    {/* Title */}
                    <h2
                        className="mb-8 font-serif font-light text-3xl sm:text-4xl md:text-5xl lg:text-6xl leading-snug
                 text-charcoal"
                    >
                        Overview
                    </h2>

                    {/* Paragraph */}
                    <p
                        className="font-sans text-lg md:text-xl leading-relaxed max-w-5xl mx-auto
                 text-charcoal/70"
                        style={{
                            fontWeight: 400,
                            fontStyle: "normal",
                            fontSize: "18px",
                        }}
                    >
                        Strengthen your application security posture with continuous, automated
                        scanning across your entire digital ecosystem. Our{" "}
                        <span className="font-semibold text-charcoal">
                            Dynamic Application Security Testing (DAST)
                        </span>{" "}
                        solution detects vulnerabilities in web applications and APIs before they can
                        be exploited. Powered by intelligent automation and real-time monitoring, it
                        provides actionable insights to remediate issues quickly and reduce exposure —
                        ensuring every release is secure, stable, and production-ready.
                    </p>

                    {/* Decorative divider */}
                    <div
                        className="mt-12 mx-auto w-24 h-1 bg-terracotta rounded-full motion-safe:animate-pulse"
                    ></div>
                </motion.div>
            </section>


            <section className="w-full bg-ivory py-20">
                <div className="max-w-6xl mx-auto px-6 text-center">
                    <h3 className="font-serif text-3xl md:text-4xl font-semibold text-charcoal mb-12">
                        Challenges in Managing Web Application Security
                    </h3>

                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {/* Card 1 */}
                        <div className="bg-white p-6 rounded-2xl border border-softgrey shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300">
                            <div className="flex items-center justify-center w-12 h-12 mx-auto mb-4 bg-olive/15 rounded-lg">
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="h-6 w-6 text-olive"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M9 12h6m2 0a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v3a2 2 0 002 2zm2 0v7m0 0h3m-3 0H9"
                                    />
                                </svg>
                            </div>
                            <h4 className="font-serif text-lg font-semibold text-charcoal mb-2">Maintain Constant Visibility</h4>
                            <p className="font-sans text-charcoal/70 text-sm">
                                Continuously monitor your applications with automated DAST scans scheduled by the hour, day, or week.
                                Stay ahead of emerging vulnerabilities and address risks before they become serious threats.
                            </p>

                        </div>

                        {/* Card 2 */}
                        <div className="bg-white p-6 rounded-2xl border border-softgrey shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300">
                            <div className="flex items-center justify-center w-12 h-12 mx-auto mb-4 bg-olive/15 rounded-lg">
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="h-6 w-6 text-olive"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M13 10V3L4 14h7v7l9-11h-7z"
                                    />
                                </svg>
                            </div>
                            <h4 className="font-serif text-lg font-semibold text-charcoal mb-2">Stay Informed and Responsive</h4>
                            <p className="font-sans text-charcoal/70 text-sm">
                                Correlate DAST results with other security insights and integrate them directly into your remediation workflows,
                                ensuring every threat is detected, prioritized, and resolved without delay.
                            </p>
                        </div>

                        {/* Card 3 */}
                        <div className="bg-white p-6 rounded-2xl border border-softgrey shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300">
                            <div className="flex items-center justify-center w-12 h-12 mx-auto mb-4 bg-olive/15 rounded-lg">
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="h-6 w-6 text-olive"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M12 8c-1.657 0-3 1.343-3 3 0 1.166.621 2.182 1.553 2.707l-.895 3.577a1 1 0 001.281 1.182l3.382-.846a1 1 0 00.764-.953V11a3 3 0 00-3-3z"
                                    />
                                </svg>
                            </div>
                            <h4 className="font-serif text-lg font-semibold text-charcoal mb-2">Keep Development Moving</h4>
                            <p className="font-sans text-charcoal/70 text-sm">
                                Align scans with your release cycles by setting custom schedules, focus areas, and maintenance windows — ensuring security testing never slows innovation or performance.
                            </p>
                        </div>

                        {/* Card 4 */}
                        <div className="bg-white p-6 rounded-2xl border border-softgrey shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300">
                            <div className="flex items-center justify-center w-12 h-12 mx-auto mb-4 bg-olive/15 rounded-lg">
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="h-6 w-6 text-olive"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                                    />
                                </svg>
                            </div>
                            <h4 className="font-serif text-lg font-semibold text-charcoal mb-2">Reduce Operational Friction</h4>
                            <p className="font-sans text-charcoal/70 text-sm">
                                Automate security testing without disrupting development. Maintain delivery speed while strengthening your DevSecOps pipeline.
                            </p>

                        </div>
                    </div>
                </div>
            </section>


            <section className="w-full bg-cream py-20">
                <div className="max-w-7xl mx-auto px-6 text-center">
                    <p className="text-terracotta font-semibold uppercase tracking-wide">
                        Benefits
                    </p>
                    <h2 className="font-serif text-4xl md:text-5xl font-semibold text-charcoal mt-2 mb-4">
                        Make Security a Continuous Practice
                    </h2>
                    <p className="font-sans text-charcoal/70 max-w-3xl mx-auto text-lg leading-relaxed mb-16">
                        Make security continuous. Automated DAST scans and expert insights keep your applications resilient by detecting issues before they’re exploited.
                    </p>

                    <div className="grid md:grid-cols-3 gap-10">
                        {/* Card 1 */}
                        <div className="bg-white p-8 rounded-2xl border border-softgrey shadow-sm hover:-translate-y-1 hover:shadow-md transition-all duration-300">
                            <div className="flex items-center justify-center w-14 h-14 mx-auto mb-6 rounded-xl bg-olive/15">
                                <svg xmlns="http://www.w3.org/2000/svg" className="w-7 h-7 text-olive" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7l9 6 9-6-9-4-9 4zm0 10l9 4 9-4M3 7v10m18-10v10" />
                                </svg>
                            </div>
                            <h3 className="font-serif text-xl font-semibold text-charcoal mb-3">Comprehensive Coverage</h3>
                            <p className="font-sans text-charcoal/70 text-sm leading-relaxed">
                                Continuously monitor all your web apps, domains, and APIs for vulnerabilities —
                                minimizing manual effort while maximizing visibility.
                            </p>
                        </div>

                        {/* Card 2 */}
                        <div className="bg-white p-8 rounded-2xl border border-softgrey shadow-sm hover:-translate-y-1 hover:shadow-md transition-all duration-300">
                            <div className="flex items-center justify-center w-14 h-14 mx-auto mb-6 rounded-xl bg-olive/15">
                                <svg xmlns="http://www.w3.org/2000/svg" className="w-7 h-7 text-olive" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 11c0-1.105.895-2 2-2h4v10H6V9h4c1.105 0 2 .895 2 2z" />
                                </svg>
                            </div>
                            <h3 className="font-serif text-xl font-semibold text-charcoal mb-3">Seamless Integrations</h3>
                            <p className="font-sans text-charcoal/70 text-sm leading-relaxed">
                                Integrate effortlessly with your existing DevOps tools — from CI/CD pipelines to issue trackers —
                                keeping vulnerability insights where your developers work best.
                            </p>

                        </div>

                        {/* Card 3 */}
                        <div className="bg-white p-8 rounded-2xl border border-softgrey shadow-sm hover:-translate-y-1 hover:shadow-md transition-all duration-300">
                            <div className="flex items-center justify-center w-14 h-14 mx-auto mb-6 rounded-xl bg-olive/15">
                                <svg xmlns="http://www.w3.org/2000/svg" className="w-7 h-7 text-olive" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m2 0a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v3a2 2 0 002 2zm2 0v7m0 0h3m-3 0H9" />
                                </svg>
                            </div>
                            <h3 className="font-serif text-xl font-semibold text-charcoal mb-3">Layered Security Testing</h3>
                            <p className="font-sans text-charcoal/70 text-sm leading-relaxed">
                                Combine continuous automated scans with periodic deep-dive assessments to fortify your defenses.
                                This hybrid approach ensures both surface vulnerabilities and complex logic flaws are identified early.
                            </p>
                        </div>
                    </div>
                </div>
            </section>


            <section
                className="relative w-full py-28 px-6 overflow-hidden transition-colors duration-500 bg-ivory text-charcoal"
            >
                {/* Header */}
                <div className="relative z-10 text-center mb-20">
                    <p className="uppercase tracking-[0.3em] text-terracotta text-sm font-semibold">
                        Our Approach
                    </p>
                    <h2 className="font-serif text-4xl md:text-6xl pb-4 mt-4 leading-tight text-charcoal">
                        Continuous Application Security with DAST & PtaaS
                    </h2>
                    <p className="max-w-2xl mx-auto mt-6 font-sans text-charcoal/70 text-base leading-relaxed">
                        We blend automated scanning, expert manual testing, and a unified platform approach to deliver complete visibility into your application and API risks. Detect vulnerabilities early, minimize delays, and embed security seamlessly across your development lifecycle.
                    </p>
                </div>

                {/* Steps using Methodology component style */}
                <div className="relative z-10 max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 justify-items-center">
                    {processSteps.map((step) => (
                        <MethodologyStep
                            key={step.id}
                            number={step.id}
                            title={step.title}
                            description={step.description}
                        />
                    ))}
                </div>
            </section>




        </div>
    );
};

export default DynamicAppSec;
