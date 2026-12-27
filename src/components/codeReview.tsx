import { ArrowRight, Globe, ShieldOff, Server, Database, BrainCircuit, Code } from "lucide-react";
import { motion, Variants } from "framer-motion";
import React from "react";
import { Lock } from "lucide-react";
import { ShieldCheck, Target, Search, Zap } from "lucide-react";
import { AlertTriangle } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import servicesImage from "@/assets/images/secure_code.jpg";
import { MethodologyStep } from "./MethodologyStep";
import { useNavigate } from "react-router-dom";

const vulnerabilities = [
  {
    id: 1,
    title: "SQL Injection",
    description:
      "Improper database queries allow attackers to inject malicious SQL, access confidential data, or manipulate your database server.",
    alert: "Even one weak query can expose your entire database.",
    icon: Database,
  },
  {
    id: 2,
    title: "Cross-Site Scripting (XSS)",
    description:
      "Malicious scripts injected into web pages can steal sessions, redirect users, or deface your site — all without direct server access.",
    alert: "XSS remains one of the most exploited web vulnerabilities.",
    icon: Code,
  },
  {
    id: 3,
    title: "Authentication Flaws",
    description:
      "Weak validation, insecure passwords, or poor session control can let attackers impersonate users or access restricted areas.",
    alert: "Authentication issues are a top cause of unauthorized access.",
    icon: Lock,
  },
  {
    id: 4,
    title: "Business Logic Errors",
    description:
      "Workflow oversights can let users bypass steps like payment or authorization checks, causing financial or data exposure risks.",
    alert: "Logic flaws are subtle but often lead to major impact.",
    icon: BrainCircuit,
  },
];

const fadeInLeft: Variants = {
  hidden: { opacity: 0, x: -50 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.8 } }
};

const processSteps = [
  {
    id: 1,
    title: "Initial Code Assessment",
    description:
      "We scan your codebase with advanced tools to detect potential security gaps and weak spots early.",
    icon: Search,
  },
  {
    id: 2,
    title: "Contextual Review",
    description:
      "Experts manually analyze business logic and workflows to confirm findings and uncover hidden flaws.",
    icon: Server,
  },
  {
    id: 3,
    title: "Collaborative Testing",
    description:
      "Our pentesters and developers simulate real-world attack scenarios to expose complex vulnerabilities.",
    icon: Target,
  },
  {
    id: 4,
    title: "Validation & Reporting",
    description:
      "We consolidate insights, validate results, and deliver prioritized, actionable remediation guidance.",
    icon: ShieldCheck,
  },
];
const codeReview: React.FC = () => {
  const navigate = useNavigate();
  const handleClick = () => {
    navigate("/contact-us");
  };
  return (
    <div className="min-h-screen bg-ivory text-charcoal overflow-x-hidden">
      {/* HERO */}
      <section
        className="relative  h-[50vh]  flex items-center justify-center overflow-hidden transition-colors duration-500"
        style={{
          backgroundImage: `url(${servicesImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >

        {/* Overlay for contrast */}
        <div className="absolute inset-0 bg-charcoal/60"></div>

        {/* Content */}
        <div className="relative z-10 flex flex-col items-center text-center px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInLeft}
            className="space-y-3 flex flex-col items-center justify-center text-center"
          >
            {/* Header */}
            <h1
              className="font-serif font-normal leading-tight max-w-6xl text-ivory
                 text-[24px] sm:text-[28px] md:text-[52px] md:leading-[1.1]"
              style={{
                fontWeight: 400,
                lineHeight: "1.1",
              }}
            >
              Secure, production-ready <span className="text-ivory">code</span>
            </h1>

            {/* Paragraph */}
            <p
              className="max-w-3xl mx-auto font-sans text-ivory/90"
              style={{
                fontWeight: 300,
                fontSize: "24px",
                lineHeight: "32px",
              }}
            >
              Find and fix vulnerabilities early with secure code reviews for faster, more reliable software delivery.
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
        className="relative w-full px-6 sm:px-4 py-[2rem] overflow-hidden transition-colors duration-500 bg-cream"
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
          {/* Subheading */}
          <div className="text-[12px] sm:text-lg md:text-xl font-semibold font-sans text-terracotta
                    mb-4 uppercase tracking-widest">
            Secure Code Review
          </div>

          {/* Responsive Main Heading */}
          <h2 className="mb-8 font-serif text-4xl sm:text-3xl md:text-4xl lg:text-[40px] leading-snug
                   text-charcoal">
            Overview
          </h2>

          {/* Paragraph with highlighted spans */}
          <p className="font-sans text-base sm:text-lg md:text-xl leading-relaxed max-w-4xl mx-auto
                  text-charcoal/70">
            Identify and remediate vulnerabilities early with our{" "}
            <span className="font-semibold text-charcoal">Secure Code Review</span> service.
            By blending intelligent automation with expert human analysis, we uncover
            hidden weaknesses in your source code. Using{" "}
            <span className="text-terracotta font-medium">OWASP-aligned methodologies</span>,
            we help ensure your applications remain secure at every stage of development—
            empowering your team to deploy with confidence and protect critical assets.
          </p>

          {/* Decorative divider */}
          <div className="mt-12 mx-auto w-24 h-1 bg-terracotta rounded-full motion-safe:animate-pulse"></div>
        </motion.div>
      </section>


      <section className="relative w-full bg-ivory py-24 overflow-hidden">
        <div className="max-w-6xl mx-auto px-6 text-center relative z-10">
          <h3 className="font-serif text-3xl md:text-4xl font-semibold text-charcoal mb-16 tracking-tight">
            Challenges Engineering Teams Face
          </h3>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
            {/* Card 1 */}
            <div className="group bg-white rounded-2xl p-8 border border-softgrey shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-500">
              <div className="flex items-center justify-center w-14 h-14 mx-auto mb-5 bg-olive/15 rounded-xl">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7 text-olive" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m2 0a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v3a2 2 0 002 2zm2 0v7m0 0h3m-3 0H9" />
                </svg>
              </div>
              <h4 className="font-serif text-lg font-semibold text-charcoal mb-3">Post-release patches impacting delivery?</h4>
              <p className="font-sans text-charcoal/70 text-sm leading-relaxed">
                Addressing vulnerabilities after production increases cost, complexity, and dev cycle friction.
              </p>

            </div>

            {/* Card 2 */}
            <div className="group bg-white rounded-2xl p-8 border border-softgrey shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-500">
              <div className="flex items-center justify-center w-14 h-14 mx-auto mb-5 bg-olive/15 rounded-xl">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7 text-olive" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h4 className="font-serif text-lg font-semibold text-charcoal mb-3">Maintain speed without compromising security</h4>
              <p className="font-sans text-charcoal/70 text-sm leading-relaxed">
                Deliver faster while upholding rigorous security standards throughout development.
              </p>
            </div>

            {/* Card 3 */}
            <div className="group bg-white rounded-2xl p-8 border border-softgrey shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-500">
              <div className="flex items-center justify-center w-14 h-14 mx-auto mb-5 bg-olive/15 rounded-xl">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7 text-olive" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 1.343-3 3 0 1.166.621 2.182 1.553 2.707l-.895 3.577a1 1 0 001.281 1.182l3.382-.846a1 1 0 00.764-.953V11a3 3 0 00-3-3z" />
                </svg>
              </div>
              <h4 className="font-serif text-lg font-semibold text-charcoal mb-3">Shift security left</h4>
              <p className="font-sans text-charcoal/70 text-sm leading-relaxed">
                Integrate testing early in the SDLC to detect vulnerabilities before they escalate.
              </p>
            </div>

            {/* Card 4 */}
            <div className="group bg-white rounded-2xl p-8 border border-softgrey shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-500">
              <div className="flex items-center justify-center w-14 h-14 mx-auto mb-5 bg-olive/15 rounded-xl">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7 text-olive" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h4 className="font-serif text-lg font-semibold text-charcoal mb-3">Reduce remediation costs</h4>
              <p className="font-sans text-charcoal/70 text-sm leading-relaxed">
                Addressing vulnerabilities pre-release minimizes costly production fixes.
              </p>

            </div>
          </div>
        </div>
      </section>



      <section className="w-full bg-cream py-[2rem]">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="text-terracotta font-semibold uppercase tracking-wide">
            Benefits
          </p>
          <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl lg:text-[40px] font-semibold text-charcoal mt-2 mb-4">
            Strengthen Your Code from the Inside Out
          </h2>
          <p className="font-sans text-charcoal/70 max-w-3xl mx-auto text-lg leading-relaxed mb-16">
            Get complete visibility into your application’s security — combining automation, expert review,
            and proven frameworks to detect and fix vulnerabilities before release.
          </p>

          <div className="grid md:grid-cols-3 gap-10">
            {/* Card 1 */}
            <div className="bg-white p-8 rounded-2xl border border-softgrey shadow-sm hover:-translate-y-1 hover:shadow-md transition-all duration-300">
              <div className="flex items-center justify-center w-14 h-14 mx-auto mb-6 rounded-xl bg-olive/15">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-7 h-7 text-olive" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7l9 6 9-6-9-4-9 4zm0 10l9 4 9-4M3 7v10m18-10v10" />
                </svg>
              </div>
              <h3 className="font-serif text-xl font-semibold text-charcoal mb-3">In-Depth Code Intelligence</h3>
              <p className="font-sans text-charcoal/70 text-sm leading-relaxed">
                Leverage static analysis and dependency scans to reveal hidden risks and gain clear insight
                into your code’s security health.
              </p>
            </div>

            {/* Card 2 */}
            <div className="bg-white p-8 rounded-2xl border border-softgrey shadow-sm hover:-translate-y-1 hover:shadow-md transition-all duration-300">
              <div className="flex items-center justify-center w-14 h-14 mx-auto mb-6 rounded-xl bg-olive/15">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-7 h-7 text-olive" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 11c0-1.105.895-2 2-2h4v10H6V9h4c1.105 0 2 .895 2 2z" />
                </svg>
              </div>
              <h3 className="font-serif text-xl font-semibold text-charcoal mb-3">Expert Manual Validation</h3>
              <p className="font-sans text-charcoal/70 text-sm leading-relaxed">
                Our specialists manually review code to detect logic flaws and confirm the real impact of automated findings.
              </p>
            </div>

            {/* Card 3 */}
            <div className="bg-white p-8 rounded-2xl border border-softgrey shadow-sm hover:-translate-y-1 hover:shadow-md transition-all duration-300">
              <div className="flex items-center justify-center w-14 h-14 mx-auto mb-6 rounded-xl bg-olive/15">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-7 h-7 text-olive" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m2 0a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v3a2 2 0 002 2zm2 0v7m0 0h3m-3 0H9" />
                </svg>
              </div>
              <h3 className="font-serif text-xl font-semibold text-charcoal mb-3">Framework-Backed Security Reviews</h3>
              <p className="font-sans text-charcoal/70 text-sm leading-relaxed">
                Following OWASP-aligned standards, we deliver consistent, in-depth reviews that expose
                architectural flaws often missed by automated tools.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="w-full bg-ivory py-20">
        {/* Header Section */}
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center mb-16">
          <p className="text-terracotta font-semibold uppercase tracking-wide">
            Vulnerability Types
          </p>
          <h2
            className="font-serif text-2xl sm:text-3xl md:text-4xl lg:text-[40px] text-charcoal mt-2"
            style={{
              lineHeight: "1.3",
            }}
          >
            Common Weaknesses That Leave Systems Exposed
          </h2>
          <p
            className="mt-4 font-sans text-charcoal/70 max-w-2xl mx-auto text-lg leading-relaxed"
          >
            Discover key coding and architectural flaws that attackers target — and fix them early through proactive reviews.
          </p>
        </div>

        {/* Cards Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto w-full px-6">
          {vulnerabilities.map((vuln) => {
            const Icon = vuln.icon;
            return (
              <Card
                key={vuln.id}
                className="w-full rounded-2xl shadow-sm hover:shadow-md transition hover:-translate-y-1 p-8 bg-white border border-softgrey text-charcoal"
              >
                <div className="flex flex-col text-left space-y-4 w-full">
                  {/* Icon and Title in One Line */}
                  <div className="flex items-center gap-4">
                    <div className="p-4 rounded-xl bg-olive/15 text-olive flex-shrink-0">
                      <Icon size={28} />
                    </div>
                    <h3
                      className="font-serif text-xl leading-tight font-semibold text-charcoal"
                    >
                      {vuln.title}
                    </h3>
                  </div>

                  <p
                    className="font-sans text-sm leading-relaxed text-charcoal/70"
                  >
                    {vuln.description}
                  </p>

                  <CardContent
                    className="rounded-xl mt-4 p-3 flex items-start gap-2 bg-terracotta/10 text-terracotta font-sans text-sm"
                  >
                    <AlertTriangle
                      size={18}
                      className="mt-0.5 flex-shrink-0 text-terracotta"
                    />
                    <span>{vuln.alert}</span>
                  </CardContent>
                </div>
              </Card>
            );
          })}
        </div>
      </section>

      <section
        className="relative w-full py-[2rem] px-6 overflow-hidden transition-colors duration-500 bg-cream text-charcoal"
      >
        {/* Header */}
        <div className="relative z-10 text-center mb-20">
          <p className="uppercase tracking-[0.3em] text-terracotta text-sm font-semibold">
            Our Approach
          </p>
          <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl lg:text-[40px] leading-tight text-charcoal mt-4">
            How We Secure Your Codebase
          </h2>
          <p className="max-w-2xl mx-auto mt-6 font-sans text-charcoal/70 text-base leading-relaxed">
            A unified process combining automation, manual review, and penetration testing to uncover and fix vulnerabilities early.
          </p>
        </div>

        {/* Step Cards (reusing MethodologyStep component) */}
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

export default codeReview;
