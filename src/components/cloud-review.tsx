
import { ArrowRight, CheckCircle, Cloud, ClipboardList, BarChart3, UserCheck, Database } from "lucide-react";
import { motion, Variants } from "framer-motion";
import heroProtection from '../assets/images/cloud.png';
import React from "react";
import { Shield, Lock, FileCheck, Activity } from "lucide-react";
import { ShieldCheck, Target, } from "lucide-react";
import { Wrench, AlertTriangle } from "lucide-react";
import servicesImage from "@/assets/images/cloud configuration.jpg";
import { MethodologyStep } from "./MethodologyStep";
import { useNavigate } from "react-router-dom";

const vulnerabilities = [
  {
    id: 1,
    title: "Authentication Weaknesses",
    description:
      "Weak or inconsistent authentication controls can let attackers bypass logins and access sensitive resources. We help enforce multi-factor authentication and strong access policies.",
    alert: "Over 60% of cloud intrusions stem from inadequate authentication mechanisms.",
    icon: Lock,
  },
  {
    id: 2,
    title: "Misconfigured Cloud Settings",
    description:
      "Even a single open bucket or exposed port can leak critical data. Our audits align configurations with industry benchmarks and least-privilege principles.",
    alert: "Roughly 70% of cloud environments contain at least one misconfiguration risk.",
    icon: ShieldCheck,
  },
  {
    id: 3,
    title: "Unpatched Vulnerabilities",
    description:
      "Outdated software and missed updates leave exploitable flaws. We help automate patch management and streamline updates to reduce exposure.",
    alert: "Nearly 40% of cloud-related breaches involve unpatched vulnerabilities.",
    icon: Wrench,
  },
  {
    id: 4,
    title: "Excessive Privileges",
    description:
      "Overly broad permissions increase your attack surface. We apply role-based access control (RBAC) to keep privileges aligned with operational needs.",
    alert: "Half of all cloud environments include accounts with unnecessary admin rights.",
    icon: UserCheck,
  },
  {
    id: 5,
    title: "Insufficient Logging & Monitoring",
    description:
      "Limited visibility allows threats to go unnoticed. We integrate advanced monitoring and alerting to detect and respond to incidents in real time.",
    alert: "About 30% of breaches remain undetected due to poor logging or alerting systems.",
    icon: Activity,
  },
  {
    id: 6,
    title: "Data Exposure Risks",
    description:
      "Misconfigured permissions or missing encryption can expose sensitive data. We ensure encryption at rest and in transit across your entire environment.",
    alert: "Around 25% of cloud storage setups inadvertently expose confidential data.",
    icon: Database,
  },
];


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

const testingTypes = [
  {
    icon: Cloud,
    title: "Cloud Configuration Review",
    description:
      "Evaluate your cloud environments against industry best practices and compliance frameworks to identify weak configurations, excessive permissions, and misaligned policies before they become security risks.",
    points: [
      "Comprehensive reviews across AWS, Azure, and GCP",
      "Identity and Access Management (IAM) validation",
      "Security assessments for serverless and containerized workloads",
    ],
  },
  {
    icon: Shield,
    title: "Cloud Penetration Testing",
    description:
      "Simulate realistic cyberattacks against your cloud workloads to uncover vulnerabilities, assess security controls, and validate the resilience of your cloud defenses.",
    points: [
      "External and internal infrastructure assessments",
      "Application and API layer attack simulations",
      "Encryption and data protection verification",
    ],
  },
  {
    icon: FileCheck,
    title: "Cloud Compliance Audits",
    description:
      "Verify that your cloud infrastructure adheres to leading regulatory and security standards through thorough assessments and actionable improvement plans.",
    points: [
      "Compliance validation for ISO 27001, GDPR, and PCI DSS",
      "Policy, control, and governance verification",
      "Detailed remediation guidance and best-practice alignment",
    ],
  },
];


const processSteps = [
  {
    id: 1,
    title: "Review Cloud Provider Policies",
    description:
      "Every major cloud provider—AWS, Azure, and GCP—enforces unique guidelines for penetration testing. We start by reviewing these policies and obtaining the necessary authorizations to ensure a fully compliant assessment.",
    icon: FileCheck,
  },
  {
    id: 2,
    title: "Define Assessment Scope",
    description:
      "In collaboration with your team, we establish clear testing objectives, define engagement boundaries, and identify critical cloud assets, services, and applications to be evaluated.",
    icon: ClipboardList,
  },
  {
    id: 3,
    title: "Conduct Controlled Testing",
    description:
      "Our specialists perform a blend of automated scans and manual testing to emulate real-world attack techniques, revealing vulnerabilities and validating the effectiveness of existing security controls.",
    icon: Target,
  },
  {
    id: 4,
    title: "Deliver Insights & Remediation Plan",
    description:
      "We categorize findings by severity and provide a comprehensive report that includes detailed analysis, actionable recommendations, and prioritized remediation guidance.",
    icon: BarChart3,
  },
];


const cloudReview: React.FC = () => {
  const navigate = useNavigate();
  const handleClick = () => {
    navigate("/contact-us");
  };
  return (
    <div className="min-h-screen bg-ivory text-charcoal overflow-x-hidden">
      {/* HERO */}
      <section
        className="relative min-h-[62vh] flex items-center justify-center overflow-hidden pt-40 pb-10 transition-colors duration-500"
        style={{
          backgroundImage: `url(${servicesImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center center",
          backgroundRepeat: "no-repeat",
          backgroundAttachment: "scroll",
        }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-charcoal/60"></div>

        {/* Content */}
        <div className="relative z-10 flex flex-col items-center text-center px-2">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInLeft}
            className="space-y-3 flex flex-col items-center justify-center text-center"
          >
            {/* Header */}
            <h1
              className="font-serif font-normal leading-tight max-w-4xl text-ivory text-xl sm:text-5xl md:text-[55px] md:leading-[1.1]"
              style={{
                fontWeight: 400,
                paddingTop: "6rem",
              }}
            >
              Secure Your{" "}
              <span className="text-ivory">Cloud Environments</span>
            </h1>

            {/* Paragraph */}
            <p
              className="max-w-3xl mx-auto font-sans text-ivory/90 text-base sm:text-lg md:text-[24px] leading-relaxed"
              style={{ fontWeight: 300 }}
            >
              Fortify your cloud infrastructure against modern threats with deep security testing and real-world attack simulations.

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

            {/* Stats Section */}
          </motion.div>
        </div>
      </section>


      <section
        className="w-full px-4 py-[2rem] lg:py-20 relative overflow-hidden transition-colors duration-500 bg-cream"
      >
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">

            {/* Left Text */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInLeft}
            >
              {/* Small Heading */}
              <div
                className="text-l font-semibold font-sans text-terracotta mb-4 uppercase tracking-wide"
              >
                CLOUD SECURITY
              </div>

              {/* Main Heading */}
              <h2
                className="mb-6 font-serif text-2xl sm:text-3xl md:text-4xl lg:text-[40px] text-charcoal"
                style={{
                  fontWeight: 300,
                  fontSize: "40px",
                  lineHeight: "43px",
                }}
              >
                What is Cloud Penetration Testing?
              </h2>

              {/* Description */}
              <p
                className="mb-8 font-sans text-charcoal/70"
                style={{
                  fontWeight: 400,
                  fontSize: "18px",
                }}
              >
                A proactive security exercise designed to uncover vulnerabilities within your cloud setup before cybercriminals can exploit them.
                Cloud penetration testing involves evaluating applications, services, and configurations hosted on cloud providers such as AWS, Azure, and GCP.
                Our team conducts every assessment in accordance with cloud provider policies, ensuring safe and effective testing that strengthens your
                overall security posture.
              </p>

              {/* Features */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {[
                  {
                    icon: Shield,
                    title: "Proactive Defense",
                    desc: "Discover and fix security flaws before they can be exploited by attackers.",
                  },
                  {
                    icon: FileCheck,
                    title: "Regulatory Compliance",
                    desc: "Meet global security standards like ISO 27001, SOC 2, and GDPR with confidence.",
                  },
                  {
                    icon: Lock,
                    title: "Data Protection",
                    desc: "Safeguard sensitive data, ensure privacy, and preserve customer trust.",
                  },
                  {
                    icon: Activity,
                    title: "Business Continuity",
                    desc: "Reduce downtime risks and maintain consistent, secure operations.",
                  },
                ].map((item, idx) => (
                  <motion.div
                    key={idx}
                    variants={fadeUp}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className="space-y-2"
                  >
                    <div className="flex items-center gap-2">
                      <item.icon className="w-5 h-5 text-olive" />
                      <h3
                        className="font-serif text-[15px] font-semibold text-charcoal"
                        style={{
                          fontWeight: 300,
                        }}
                      >
                        {item.title}
                      </h3>
                    </div>

                    <p
                      className="font-sans text-charcoal/70 text-[15px]"
                      style={{
                        fontWeight: 400,
                      }}
                    >
                      {item.desc}
                    </p>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Right Image */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInRight}
              className="relative"
            >
              <img
                src={heroProtection}
                alt="Cloud Security Assessment"
                className="rounded-2xl w-full border border-softgrey shadow-sm"
                style={{ boxShadow: "none", background: "transparent" }}
              />
            </motion.div>
          </div>
        </div>
      </section>


      <section className="w-full bg-ivory py-[2rem]">
        {/* Header Section */}
        <div className="text-center mb-16 px-6">
          <p className="text-terracotta font-semibold uppercase tracking-wide">
            Our Services
          </p>
          <h2
            className="font-serif text-2xl sm:text-3xl md:text-4xl lg:text-[40px] font-semibold text-charcoal mt-2"
          >
            Types of Cloud Security Testing
          </h2>
          <p
            className="mt-4 font-sans text-charcoal/70 max-w-3xl mx-auto text-lg leading-relaxed"
          >
            Comprehensive cloud security assessments designed to fortify your infrastructure and protect your most critical data.
          </p>
        </div>

        {/* Cards Section */}
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testingTypes.map(({ icon: Icon, title, description, points }, index) => (
            <div
              key={index}
              className="bg-white shadow-sm rounded-2xl p-6 border border-softgrey hover:shadow-md transition-all duration-300"
            >
              {/* Icon + Title on same line */}
              <div className="flex items-center gap-4 mb-3">
                <div className="w-10 h-10 bg-olive/15 text-olive rounded-lg flex items-center justify-center">
                  <Icon className="w-5 h-5" />
                </div>
                <h3
                  className="font-serif text-xl font-semibold text-charcoal"
                >
                  {title}
                </h3>
              </div>

              {/* Description */}
              <p
                className="font-sans text-charcoal/70 mb-3 text-sm"
              >
                {description}
              </p>

              {/* Points */}
              <ul className="space-y-1 text-sm">
                {points.map((point, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <CheckCircle className="text-olive w-4 h-4 flex-shrink-0" />
                    <span
                      className="font-sans text-charcoal"
                    >
                      {point}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section
        className="relative w-full py-[2rem] px-6 overflow-hidden transition-colors duration-500 bg-cream text-charcoal"
      >
        {/* Header */}
        <div className="relative z-10 text-center mb-20">
          <p className="uppercase tracking-[0.3em] text-terracotta text-sm font-semibold">
            Methodology
          </p>
          <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl lg:text-[40px] pb-1 mt-4 leading-tight text-charcoal">
            Our Approach to Cloud Security Testing
          </h2>
          <p className="max-w-2xl mx-auto mt-3 font-sans text-charcoal/70 text-base leading-relaxed">
            A structured and detailed methodology that provides a complete, transparent view of your cloud environment’s security posture.
          </p>
        </div>

        {/* Step Cards */}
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


      <section className="w-full bg-ivory py-[2rem]">
        {/* Header Section */}
        <div className="text-center mb-16 px-6">
          <h4
            className="text-sm font-semibold uppercase tracking-wide mb-2 text-terracotta font-sans"
          >
            Security Insights
          </h4>
          <h2
            className="font-serif text-2xl sm:text-3xl md:text-4xl lg:text-[40px] font-semibold text-charcoal"
          >
            Common Cloud Vulnerabilities
          </h2>
          <p
            className="mt-4 max-w-2xl mx-auto font-sans text-lg leading-relaxed text-charcoal/70"
          >
            Identify prevalent weaknesses in cloud environments and mitigate them early to avoid breaches and service interruptions.
          </p>
        </div>

        {/* Cards Section */}
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {vulnerabilities.map((vuln) => {
            const Icon = vuln.icon;
            return (
              <div
                key={vuln.id}
                className="bg-white shadow-sm rounded-2xl p-6 border border-softgrey hover:shadow-md transition-all duration-300"
              >
                {/* Icon + Title on same line */}
                <div className="flex items-center gap-4 mb-3">
                  <div className="w-10 h-10 bg-olive/15 text-olive rounded-lg flex items-center justify-center">
                    <Icon size={24} />
                  </div>
                  <h3
                    className="font-serif text-lg font-semibold text-charcoal"
                  >
                    {vuln.title}
                  </h3>
                </div>

                {/* Description */}
                <p
                  className="font-sans text-charcoal/70 mb-3 text-sm leading-relaxed"
                >
                  {vuln.description}
                </p>

                {/* Alert */}
                <div
                  className="text-sm rounded-xl mt-4 p-3 flex items-start gap-2 bg-terracotta/10 text-terracotta"
                >
                  <AlertTriangle
                    size={18}
                    className="mt-0.5 flex-shrink-0 text-terracotta"
                  />
                  <span className="font-sans">{vuln.alert}</span>
                </div>


              </div>
            );
          })}
        </div>
      </section>


    </div>
  );
};

export default cloudReview;
