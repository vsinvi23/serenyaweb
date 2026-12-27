import { ButtonLink, PageHero, Section, StatusBadge, demoLink } from "../components/ui";
import { Status } from "../data/status";

const capabilities: { text: string; status: Status }[] = [
  { text: "Network, cloud and Kubernetes certificate discovery", status: "Implemented" },
  { text: "Built-in internal CA with CRL and OCSP", status: "Implemented" },
  { text: "ACME v2 client and ACME server for your own estate", status: "Implemented" },
  { text: "Auto-renewal and CSR-based issuance", status: "Implemented" },
  { text: "Bulk issue, renew and revoke for up to 500 hosts per request", status: "Implemented" },
  { text: "HSM administration, PKCS#11 and KMIP integration", status: "Implemented" },
  { text: "CI/CD pipelines for GitHub Actions, GitLab CI and Jenkins", status: "Implemented" },
  { text: "Expiry alerts at 30, 14, 7 and 1 days by email and webhook", status: "Implemented" },
  { text: "Append-only audit trail, SAML SSO, TOTP MFA and RBAC", status: "Implemented" },
  { text: "Post-quantum readiness: CBOM, risk scoring and a lab CA", status: "Partial" },
  { text: "Windows Certificate Store and Active Directory discovery", status: "Not yet" },
];

const comparison: [string, string, string][] = [
  ["Network, cloud and Kubernetes discovery", "Yes", "Yes"],
  ["Windows Certificate Store and Active Directory discovery", "Not yet", "Yes"],
  ["Built-in internal CA with CRL and OCSP", "Yes", "Not stated"],
  ["ACME v2 client and ACME server", "Yes", "Not stated"],
  ["Commercial CA connectors (EJBCA, DigiCert, Sectigo, Entrust)", "Yes", "Yes"],
  ["Post-quantum readiness and hybrid certificates", "Partial", "Not stated"],
  ["Bulk issue, renew and revoke (up to 500 hosts per request)", "Yes", "Not stated"],
  ["Automated deployment to load balancers and web servers", "Yes", "Yes"],
  ["Multi-tenant SaaS with a platform provisioning API", "Yes", "Not stated"],
  ["Swagger and OpenAPI documentation", "Yes", "Not stated"],
];

export default function CertAxis() {
  return (
    <>
      <PageHero
        eyebrow="CertAxis · Certificate Lifecycle Management and PKI"
        title="Find every certificate. Renew it before it breaks."
        lead="CertAxis discovers, issues, renews, revokes and audits certificates across your estate. It runs on-premises or as multi-tenant SaaS."
        status="Partial"
        actions={
          <>
            <ButtonLink to={demoLink}>Request a Demo</ButtonLink>
            <ButtonLink to="/pqc-readiness" variant="ghost">PQC readiness</ButtonLink>
          </>
        }
      />

      <Section id="capabilities" eyebrow="Capabilities" title="What CertAxis does today">
        <ul className="divide-y divide-softgrey border-y border-softgrey">
          {capabilities.map((c) => (
            <li key={c.text} className="flex items-center justify-between gap-4 py-3">
              <span className="text-sm text-charcoal">{c.text}</span>
              <StatusBadge status={c.status} />
            </li>
          ))}
        </ul>
      </Section>

      <Section id="advantage" eyebrow="Competitive advantage" title="How CertAxis compares" tone="cream">
        <p className="max-w-3xl text-sm leading-relaxed text-charcoal/75">
          Compared with a leading market CLM platform (Competitor A), using its public material. Competitor A&rsquo;s claims are vendor statements and have not been independently verified. &ldquo;Not stated&rdquo; means the item is not in its public material, not that it is absent.
        </p>
        <div className="mt-6 overflow-x-auto rounded-xl border border-softgrey bg-white">
          <table className="w-full min-w-[520px] text-left text-sm">
            <thead className="bg-charcoal text-ivory">
              <tr>
                <th className="px-4 py-2.5 font-medium">Capability</th>
                <th className="px-4 py-2.5 font-medium">CertAxis</th>
                <th className="px-4 py-2.5 font-medium">Competitor A</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-softgrey">
              {comparison.map(([cap, a, b]) => (
                <tr key={cap}>
                  <td className="px-4 py-2.5">{cap}</td>
                  <td className="px-4 py-2.5 font-medium">{a}</td>
                  <td className="px-4 py-2.5 text-charcoal/70">{b}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-sm text-charcoal/75">
          <strong>Where Competitor A leads today:</strong> Windows Certificate Store and Active Directory discovery is the one capability not yet in CertAxis.
        </p>
      </Section>

      <Section eyebrow="Deployment" title="Run it where your estate runs">
        <p className="max-w-3xl text-sm leading-relaxed text-charcoal/75">
          On-premises for a single organisation, or multi-tenant SaaS. Docker quick start, Java 21 LTS, Spring Boot and PostgreSQL 15. Redis is optional. Terminate TLS at your reverse proxy and keep off-host backups.
        </p>
        <div className="mt-6"><ButtonLink to={demoLink}>Request a Demo</ButtonLink></div>
      </Section>
    </>
  );
}
