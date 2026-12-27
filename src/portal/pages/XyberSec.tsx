import { ButtonLink, PageHero, Section, StatusBadge, demoLink } from "../components/ui";
import { Status } from "../data/status";

type Cap = { text: string; status: Status };
type Module = { id: string; title: string; status: Status; summary: string; caps: Cap[] };

// Details follow XyberSec_Product_Brochure.html. Status is set from the code audit of the
// xybesrgit repo: anything the audit could not confirm is "To be confirmed", not delivered.
const modules: Module[] = [
  {
    id: "siem", title: "SIEM & correlation", status: "To be launched",
    summary: "Collect, normalise and correlate logs from endpoints, networks, cloud and identity into one searchable model.",
    caps: [
      { text: "Syslog (RFC 3164/5424) and CEF over UDP and TCP", status: "Implemented" },
      { text: "Syslog over TLS", status: "To be confirmed" },
      { text: "Wazuh, Zeek, Suricata, AWS CloudTrail, Azure Activity and GCP Audit log ingest", status: "Implemented" },
      { text: "Sigma-compatible rule engine with a built-in rule library", status: "Implemented" },
      { text: "Cross-source, statistical (z-score) and time-window correlation, and kill-chain campaign detection", status: "Implemented" },
      { text: "Test rules against historical events before enabling them", status: "Implemented" },
      { text: "IOC, asset and ATT&CK enrichment, alert de-duplication and SLA tracking", status: "Partial" },
      { text: "Normalisation for OT/ICS protocols (BACnet, IEC-104, S7comm)", status: "To be confirmed" },
    ],
  },
  {
    id: "dlp", title: "Data Loss Prevention", status: "To be launched",
    summary: "Detect and control sensitive data across endpoint channels, with India-native identifiers and a DPDP breach-report workflow.",
    caps: [
      { text: "USB, clipboard, print, email (SMTP), browser chat and screen capture monitors", status: "Implemented" },
      { text: "Network, cloud storage, database, file share, process and files-at-rest monitors", status: "To be confirmed" },
      { text: "100+ built-in patterns for financial data, government IDs, credentials, secrets and PII", status: "Implemented" },
      { text: "Aadhaar identifier with Verhoeff checksum", status: "Not yet" },
      { text: "Checksum validation on card, SSN and EU VAT numbers", status: "Implemented" },
      { text: "OCR for sensitive text in images and scanned PDFs, in English and Hindi", status: "Implemented" },
      { text: "HTTPS content inspection, off by default and enabled only after a legal-disclosure acknowledgement", status: "Partial" },
      { text: "Custom patterns and keyword dictionaries, with English and Hindi classification markings", status: "To be confirmed" },
      { text: "DPDP breach-report generator that flags incidents against the 72-hour window", status: "Implemented" },
      { text: "Encrypted archive and PDF detection", status: "Implemented" },
    ],
  },
  {
    id: "ueba", title: "UEBA", status: "To be launched",
    summary: "Behavioural baselines, peer-group comparison and risk scoring for users, hosts and service accounts, with plain-language reasons.",
    caps: [
      { text: "Behavioural baselines and peer-group comparison for users, hosts and service accounts", status: "Implemented" },
      { text: "Streaming anomaly detection (random cut forest) with per-entity scoring", status: "Implemented" },
      { text: "Impossible-travel detection with GeoIP", status: "Implemented" },
      { text: "Entity risk ranking and entity relationship graph, with a reason for each score change", status: "Implemented" },
      { text: "Triage feedback that lowers the score of noisy detectors", status: "Partial" },
      { text: "Non-human identity detectors for service accounts", status: "Implemented" },
      { text: "Non-human identity detectors for AI agents", status: "To be confirmed" },
      { text: "Identity signals from Keycloak, Okta and Microsoft Entra ID", status: "To be confirmed" },
    ],
  },
  {
    id: "vulnerability-management", title: "Vulnerability Management & Exposure", status: "To be launched",
    summary: "Vulnerability ingest from scanners, prioritised by CVSS, EPSS and CISA KEV, with external attack-surface checks and triage.",
    caps: [
      { text: "Vulnerability ingest from Greenbone/OpenVAS, Qualys and Tenable", status: "Implemented" },
      { text: "Risk score combining CVSS, EPSS, CISA KEV and asset criticality", status: "Implemented" },
      { text: "External attack-surface checks: certificate expiry, legacy TLS and open ports", status: "Implemented" },
      { text: "Finding triage with status history", status: "Implemented" },
      { text: "Nmap discovery, including ICS/OT", status: "Partial" },
    ],
  },
  {
    id: "xdr-edr", title: "XDR & EDR", status: "To be launched",
    summary: "Joins SIEM, endpoint, network and identity signals into one incident, with blast radius, process tree and timeline.",
    caps: [
      { text: "Cross-telemetry incidents joining SIEM, endpoint, network, identity and DLP signals", status: "Implemented" },
      { text: "Blast radius, process tree and incident timeline", status: "Implemented" },
      { text: "Kill-chain templates for ransomware, APT, insider data theft, credential attack and supply chain", status: "To be confirmed" },
      { text: "Kernel telemetry: eBPF on Linux and event tracing on Windows", status: "Partial" },
      { text: "Kernel telemetry through ETW (Windows) and Endpoint Security (macOS)", status: "Not yet" },
      { text: "Kill process and quarantine file", status: "Implemented" },
      { text: "Host isolation with auto-revert safeguard", status: "Partial" },
      { text: "Remote shell", status: "Partial" },
      { text: "Operate alongside an existing EDR (CrowdStrike, SentinelOne, osquery, Velociraptor)", status: "Partial" },
    ],
  },
  {
    id: "ndr", title: "Network Detection (NDR)", status: "To be launched",
    summary: "Flow and sensor analytics for beaconing, lateral movement, worm propagation and DDoS.",
    caps: [
      { text: "NetFlow v5, v9, IPFIX and sFlow collection", status: "Implemented" },
      { text: "Zeek, Suricata and Snort integration", status: "Implemented" },
      { text: "Detectors for beaconing, lateral movement, worm propagation, long-lived connections and DDoS", status: "Implemented" },
      { text: "Packet capture with rolling retention", status: "Partial" },
      { text: "TLS client fingerprinting (JA3, JA4)", status: "To be confirmed" },
    ],
  },
  {
    id: "soar", title: "SOAR & Case Management", status: "To be launched",
    summary: "Playbooks with conditional logic and approval gates, integrations for tickets and chat, and cases with SLA escalation.",
    caps: [
      { text: "Playbook engine with conditional logic and approval gates for destructive steps", status: "Implemented" },
      { text: "Sandboxed scripts within playbooks", status: "Partial" },
      { text: "Ready-to-run playbooks for ransomware, phishing, insider threat and C2 disruption", status: "To be confirmed" },
      { text: "Block IP or domain, isolate host, kill process, quarantine file", status: "Partial" },
      { text: "Jira and ServiceNow tickets; Slack, Teams and PagerDuty notifications", status: "Implemented" },
      { text: "Email notifications", status: "Not yet" },
      { text: "Action profiles for FortiGate", status: "Implemented" },
      { text: "Action profiles for PAN-OS", status: "Partial" },
      { text: "Action profiles for Check Point, Cisco FMC, CrowdStrike, Defender and Zscaler", status: "To be confirmed" },
      { text: "Cases with artifacts, a war room and SLA escalation", status: "Partial" },
    ],
  },
  {
    id: "ai-copilot", title: "AI Copilot (on-premises)", status: "To be launched",
    summary: "AI-assisted triage, summaries and rule drafting that runs on your hardware. It suggests; analysts decide.",
    caps: [
      { text: "Alert triage, incident summaries and close reports", status: "Implemented" },
      { text: "Draft Sigma rules for analyst review", status: "Implemented" },
      { text: "Personal data redacted before any model prompt", status: "Implemented" },
      { text: "Containment still passes approval gates", status: "Implemented" },
      { text: "Natural-language threat hunting", status: "Partial" },
      { text: "Local-only model routing for air-gapped sites", status: "Partial" },
      { text: "Local knowledge base (RAG) over your own data", status: "To be confirmed" },
      { text: "Measured accuracy of AI detections", status: "Not yet" },
    ],
  },
  {
    id: "platform", title: "Platform, reporting & deployment", status: "To be launched",
    summary: "Multi-tenant on-premises deployment, hash-chained audit records, and modular Docker Compose profiles.",
    caps: [
      { text: "Modular install with Docker Compose add-on profiles", status: "Implemented" },
      { text: "Hash-chained, signed audit records (requires a configured signing key)", status: "Implemented" },
      { text: "Role-based access control", status: "Partial" },
      { text: "Multi-tenant isolation in database, event stream and indices (not every table forces row-level security yet)", status: "Partial" },
      { text: "Air-gap installation bundle", status: "Partial" },
      { text: "High-availability overlay for PostgreSQL and Kafka", status: "Partial" },
      { text: "NIS2 Article 23 incident report and DSAR workflows", status: "To be confirmed" },
      { text: "Executive and incident reports in DOCX, XLSX and PDF", status: "To be confirmed" },
    ],
  },
];

const threatIntel: Cap[] = [
  { text: "MISP, AlienVault OTX, VirusTotal and GreyNoise integrations", status: "Implemented" },
  { text: "TAXII 2.1 feeds and a built-in TAXII 2.1 server", status: "To be confirmed" },
  { text: "STIX 2.1 indicator output", status: "To be confirmed" },
];

export default function XyberSec() {
  return (
    <>
      <PageHero
        eyebrow="XyberSec · Unified Security Operations Platform"
        title="Run your entire SOC inside your own walls."
        lead="XyberSec brings SIEM, data loss prevention, behavioural analytics, endpoint and network detection, automated response and an on-premises AI copilot together in one multi-tenant platform. It can run without an internet connection."
        actions={
          <>
            <ButtonLink to={demoLink}>Book a demo</ButtonLink>
            <ButtonLink to="/contact?product=xybersec&type=pilot" variant="ghost">Scope a pilot</ButtonLink>
          </>
        }
      />
      <section className="bg-ivory pb-4">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <p className="text-sm text-charcoal/70">
            Platform status: <StatusBadge status="To be launched" /> XyberSec is to be launched. It is not yet fully market ready. Each capability below carries its own status. Lab validation is in progress.
          </p>
        </div>
      </section>

      <Section id="modules" eyebrow="Modules" title="One data model, one console">
        <div className="divide-y divide-softgrey border-y border-softgrey">
          {modules.map((m) => (
            <a key={m.id} href={`#${m.id}`} className="flex items-center justify-between gap-4 py-3 hover:text-terracotta">
              <div className="flex items-start justify-between gap-3">
                <h3 className="font-serif text-lg leading-snug">{m.title}</h3>
                <StatusBadge status={m.status} />
              </div>
              <p className="mt-2 text-sm text-charcoal/70 leading-relaxed">{m.summary}</p>
            </a>
          ))}
        </div>
      </Section>

      {modules.map((m, i) => (
        <Section key={m.id} id={m.id} tone={i % 2 === 0 ? "cream" : "ivory"}>
          <div className="flex flex-wrap items-center gap-3">
            <h2 className="font-serif text-3xl">{m.title}</h2>
            <StatusBadge status={m.status} />
          </div>
          <p className="mt-4 max-w-3xl text-charcoal/75 leading-relaxed">{m.summary}</p>
          <ul className="mt-6 grid gap-x-10 md:grid-cols-2">
            {m.caps.map((c) => (
              <li key={c.text} className="flex items-start justify-between gap-4 border-b border-softgrey py-3">
                <span className="text-sm leading-relaxed">{c.text}</span>
                <span className="shrink-0"><StatusBadge status={c.status} /></span>
              </li>
            ))}
          </ul>
        </Section>
      ))}

      <Section id="threat-intel" eyebrow="Threat intelligence" title="Share and enrich indicators">
        <ul className="grid gap-x-10 md:grid-cols-2">
          {threatIntel.map((c) => (
            <li key={c.text} className="flex items-start justify-between gap-4 border-b border-softgrey py-3">
              <span className="text-sm leading-relaxed">{c.text}</span>
              <span className="shrink-0"><StatusBadge status={c.status} /></span>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="charcoal" eyebrow="Next step" title="See XyberSec on your own data">
        <p className="max-w-2xl text-ivory/80 leading-relaxed">
          A scoped pilot on your infrastructure, measured against your requirements. Model tuning and connector checks happen during the pilot.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink to={demoLink}>Request a demo</ButtonLink>
          <ButtonLink to="/contact?product=xybersec&type=pilot" variant="ghost">Scope a pilot</ButtonLink>
        </div>
      </Section>
    </>
  );
}
