import { ButtonLink, Card, Grid, PageHero, Section, demoLink } from "../components/ui";

const consultation = "/contact?product=multiple&type=consultation";

export default function Services() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Advisory, engineering and managed services."
        lead="SerenyaX delivers services across digital transformation and cybersecurity, and connects them to our own platforms where it helps."
        status="To be confirmed"
        actions={
          <>
            <ButtonLink to={demoLink}>Request a Demo</ButtonLink>
            <ButtonLink to="/contact" variant="ghost">Talk to our experts</ButtonLink>
          </>
        }
      />
      <Section>
        <p className="-mt-4 max-w-2xl text-sm leading-relaxed text-charcoal/70">
          Service scope, delivery and commercial terms are confirmed per engagement.
        </p>
      </Section>

      <Section id="transformation" tone="cream" eyebrow="Digital Transformation" title="Digital Transformation">
        <Grid cols={3}>
          <Card title="Digital transformation consulting" status="To be confirmed"
            footer={<ButtonLink to={consultation} variant="ghost">Discuss this service</ButtonLink>}>
            Advice on planning and sequencing digital change across existing systems.
          </Card>
          <Card title="AI integration and automation" status="To be confirmed"
            footer={<ButtonLink to={consultation} variant="ghost">Discuss this service</ButtonLink>}>
            Scoping how AI and automation could fit into existing workflows.
          </Card>
          <Card title="Document management implementation (DSpace-based)" status="To be confirmed"
            footer={<ButtonLink to="/dms" variant="ghost">View DMS</ButtonLink>}>
            Implementation of a DSpace-based document repository, with the AI layer confirmed separately.
          </Card>
          <Card title="Enterprise workflow modernisation" status="To be confirmed"
            footer={<ButtonLink to={consultation} variant="ghost">Discuss this service</ButtonLink>}>
            Review and redesign of approval and processing workflows across teams.
          </Card>
          <Card title="Systems integration" status="To be confirmed"
            footer={<ButtonLink to={consultation} variant="ghost">Discuss this service</ButtonLink>}>
            Connecting existing applications and data sources to one another.
          </Card>
        </Grid>
      </Section>

      <Section id="security" eyebrow="Cybersecurity" title="Cybersecurity and Digital Trust">
        <Grid cols={3}>
          <Card title="Security assessments and VAPT" status="To be confirmed"
            footer={<ButtonLink to={consultation} variant="ghost">Discuss this service</ButtonLink>}>
            Vulnerability assessment and penetration testing of applications and infrastructure.
          </Card>
          <Card title="Security architecture and implementation" status="To be confirmed"
            footer={<ButtonLink to={consultation} variant="ghost">Discuss this service</ButtonLink>}>
            Designing and building security controls into systems and their environments.
          </Card>
          <Card title="Managed security operations" status="To be confirmed"
            footer={<ButtonLink to={consultation} variant="ghost">Discuss this service</ButtonLink>}>
            Ongoing security operations, offered only where confirmed for an engagement.
          </Card>
          <Card title="PKI consulting and modernisation" status="To be confirmed"
            footer={<ButtonLink to={consultation} variant="ghost">Discuss this service</ButtonLink>}>
            Review and modernisation of public key infrastructure design and operations.
          </Card>
          <Card title="Certificate lifecycle implementation (CertAxis)" status="To be confirmed"
            footer={<ButtonLink to="/certaxis" variant="ghost">View CertAxis</ButtonLink>}>
            Implementation of certificate issuance, renewal and tracking with CertAxis.
          </Card>
          <Card title="PQC readiness assessments and migration planning" status="To be confirmed"
            footer={
              <div className="flex flex-wrap gap-2">
                <ButtonLink to="/pqc-readiness" variant="ghost">PQC readiness</ButtonLink>
                <ButtonLink to="/pqc-migration-services" variant="ghost">PQC migration</ButtonLink>
              </div>
            }>
            Assessing readiness for post-quantum cryptography and planning the migration.
          </Card>
          <Card title="Security integration and deployment (XyberSec)" status="To be confirmed"
            footer={<ButtonLink to="/xybersec" variant="ghost">View XyberSec</ButtonLink>}>
            Deployment and integration of XyberSec into an existing environment.
          </Card>
        </Grid>
      </Section>

      <Section tone="charcoal">
        <p className="max-w-2xl font-serif text-2xl leading-snug">Want to discuss a service for your organisation?</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <ButtonLink to={demoLink}>Request a Demo</ButtonLink>
          <ButtonLink to="/contact" variant="ghost">Talk to our experts</ButtonLink>
        </div>
      </Section>
    </>
  );
}
