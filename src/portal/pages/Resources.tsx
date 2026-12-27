import { ButtonLink, Card, PageHero, Section } from "../components/ui";

export default function Resources() {
  return (
    <>
      <PageHero
        eyebrow="Resources"
        title="Documentation and downloads."
        lead="Product guides, briefs and technical references will be published here as they are confirmed."
      />
      <Section tone="cream">
        <ul className="grid gap-5">
          <li>
            <Card title="CertAxis product brochure" status="To be confirmed"
              footer={<ButtonLink to="/certaxis" variant="ghost">CertAxis product page</ButtonLink>}>
              Download coming soon.
            </Card>
          </li>
          <li>
            <Card title="XyberSec module overview" status="To be confirmed"
              footer={<ButtonLink to="/xybersec" variant="ghost">See XyberSec</ButtonLink>}>
              Overview of the XyberSec modules.
            </Card>
          </li>
          <li>
            <Card title="PQC readiness overview" status="To be confirmed"
              footer={<ButtonLink to="/pqc-readiness" variant="ghost">See PQC readiness</ButtonLink>}>
              Overview of post-quantum cryptography readiness.
            </Card>
          </li>
        </ul>
      </Section>
    </>
  );
}
