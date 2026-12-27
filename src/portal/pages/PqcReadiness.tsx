import type { Status } from "../data/status";
import { ButtonLink, demoLink, PageHero, Section, StatusBadge } from "../components/ui";

const steps: { name: string; text: string }[] = [
  { name: "Discover", text: "Find certificates and keys across the estate." },
  { name: "Inventory", text: "Record owners, algorithms and expiry." },
  { name: "Assess", text: "Score algorithm exposure." },
  { name: "Test", text: "Try hybrid and ML-DSA certificates in a lab CA." },
  { name: "Plan", text: "Phase the cutover." },
  { name: "Migrate", text: "Move assets with rollback." },
  { name: "Govern", text: "Track progress and evidence." },
];

const providedItems: { text: string; status: Status; note?: string }[] = [
  { text: "Cryptographic inventory of certificates and their algorithms", status: "Implemented" },
  { text: "CBOM (Cryptographic Bill of Materials) export", status: "Partial" },
  { text: "Algorithm risk scoring", status: "Partial" },
  { text: "Quantum-vulnerable asset prioritisation", status: "Partial" },
  { text: "PQC algorithm catalogue and readiness assessment", status: "Partial" },
  { text: "Hybrid and ML-DSA certificate testing in a lab CA", status: "Partial" },
  { text: "Phased migration planning", status: "Roadmap" },
  {
    text: "Automated enterprise-wide PQC migration",
    status: "Not yet",
    note: "CertAxis does not yet automate enterprise-wide PQC migration.",
  },
];

const cbomRows: string[][] = [
  ["web-portal.example.internal", "Certificate", "RSA-2048", "2027-03-30", "Payments team", "Migrate"],
  ["device-auth-ca", "CA certificate", "ECDSA P-256", "2031-01-15", "PKI team", "Plan"],
  ["vpn-gateway", "Certificate", "RSA-3072", "2028-09-01", "Network team", "Plan"],
];
const cbomHeaders = ["Asset", "Type", "Algorithm", "Expiry", "Owner", "Quantum status"];

const roadmap: { phase: string; dates: string; text: string }[] = [
  { phase: "Phase 1", dates: "Jan–Jun 2027", text: "Renew and deploy automatically." },
  { phase: "Phase 2", dates: "Jul–Dec 2027", text: "Windows estate and commercial CA." },
  { phase: "Phase 3", dates: "Jan–Jun 2028", text: "Certificates as code, Vault and PQC readiness." },
  { phase: "Phase 4", dates: "Jul–Dec 2028", text: "Resilience, air gap and board reporting." },
];

export default function PqcReadiness() {
  return (
    <>
      <PageHero
        eyebrow="Post-Quantum Cryptography Readiness"
        title="Prepare for the post-quantum era."
        lead="Know which certificates and keys you have, which algorithms they use, and which ones to move first. Build a phased plan you can track."
        status="Partial"
        actions={
          <>
            <ButtonLink to="/pqc-migration-services">Request a PQC Readiness Assessment</ButtonLink>
            <ButtonLink to={demoLink} variant="ghost">
              Request a Demo
            </ButtonLink>
          </>
        }
      />

      <Section id="why" eyebrow="Background" title="Why cryptographic agility matters" tone="cream">
        <p className="max-w-3xl text-base leading-relaxed text-charcoal/80">
          Classical public-key algorithms (RSA, ECDSA, EdDSA, ECDH) are expected to be deprecated after 2030 and disallowed
          after 2035 under NIST IR 8547. A certificate and key inventory is the foundation for planning that move.
        </p>
      </Section>

      <Section id="workflow" eyebrow="Workflow" title="The migration workflow" tone="ivory">
        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-7">
          {steps.map((s, i) => (
            <li key={s.name} className="border-t-2 border-terracotta pt-4">
              <p className="text-xs font-semibold tracking-[0.12em] text-terracotta">STEP {i + 1}</p>
              <p className="mt-2 font-serif text-xl">{s.name.toUpperCase()}</p>
              <p className="mt-2 text-sm leading-relaxed text-charcoal/75">{s.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="provides" eyebrow="Capabilities" title="What CertAxis provides" tone="cream">
        <ul className="divide-y divide-softgrey border-y border-softgrey">
          {providedItems.map((c) => (
            <li key={c.text} className="flex flex-col gap-2 py-4 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
              <div className="min-w-0 break-words">
                <p className="text-sm leading-relaxed text-charcoal">{c.text}</p>
                {c.note && <p className="mt-1 text-sm leading-relaxed text-charcoal/60">{c.note}</p>}
              </div>
              <div className="shrink-0">
                <StatusBadge status={c.status} />
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="cbom" eyebrow="Example" title="CBOM at a glance" tone="ivory">
        <p className="max-w-3xl text-sm font-semibold text-charcoal/70">Illustrative example, not product output.</p>

        {/* Mobile: stacked rows, so the page never scrolls horizontally */}
        <div className="mt-6 space-y-4 md:hidden">
          {cbomRows.map((row) => (
            <div key={row[0]} className="rounded-xl border border-softgrey bg-white p-4 text-sm">
              {row.map((cell, i) => (
                <div key={cbomHeaders[i]} className="flex justify-between gap-4 py-1">
                  <span className="text-charcoal/60">{cbomHeaders[i]}</span>
                  <span className="break-all text-right font-medium">{cell}</span>
                </div>
              ))}
            </div>
          ))}
        </div>

        {/* md and up: table */}
        <div className="mt-6 hidden overflow-hidden rounded-xl border border-softgrey bg-white md:block">
          <table className="w-full table-fixed text-left text-sm">
            <thead className="bg-cream text-charcoal">
              <tr>
                {cbomHeaders.map((h) => (
                  <th key={h} className="px-4 py-3 font-semibold">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {cbomRows.map((row) => (
                <tr key={row[0]} className="border-t border-softgrey align-top">
                  {row.map((cell, i) => (
                    <td key={cbomHeaders[i]} className="break-words px-4 py-3 text-charcoal/85">
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section id="roadmap" eyebrow="Roadmap" title="Migration roadmap" tone="cream">
        <div className="mb-8 flex flex-wrap items-center gap-3">
          <StatusBadge status="Roadmap" />
          <p className="text-sm text-charcoal/70">Planned phases, not committed delivery dates.</p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {roadmap.map((r) => (
            <div key={r.phase} className="border-t-2 border-mutedblue pt-4">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-mutedblue">{r.dates}</p>
              <h3 className="mt-2 font-serif text-xl">{r.phase}</h3>
              <p className="mt-2 text-sm leading-relaxed text-charcoal/75">{r.text}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="ivory">
        <div className="flex flex-wrap gap-3">
          <ButtonLink to="/pqc-migration-services">See PQC migration services</ButtonLink>
          <ButtonLink to={demoLink} variant="ghost">
            Request a Demo
          </ButtonLink>
        </div>
      </Section>
    </>
  );
}
