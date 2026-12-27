import { ButtonLink, Card, demoLink, Grid, PageHero, Section } from "../components/ui";

const engagementAreas: { title: string; body: string }[] = [
  {
    title: "PQC readiness assessment",
    body: "Reviews your current cryptographic posture and how ready your certificate and key estate is for post-quantum migration.",
  },
  {
    title: "Cryptographic discovery and inventory",
    body: "Locates certificates, keys and the algorithms they use across your estate, and records them in an inventory.",
  },
  {
    title: "CBOM development and analysis",
    body: "Builds and analyses a Cryptographic Bill of Materials for the assets in scope.",
  },
  {
    title: "Quantum-risk prioritisation",
    body: "Ranks in-scope assets by their exposure to quantum-vulnerable algorithms so that effort can be sequenced.",
  },
  {
    title: "PKI and CA modernisation",
    body: "Reviews certificate authority design and operations, and plans changes that support algorithm agility.",
  },
  {
    title: "Hybrid and PQC lab pilot",
    body: "Sets up a lab pilot of hybrid and PQC certificates to test how they work with your systems.",
  },
  {
    title: "Migration roadmap and architecture",
    body: "Produces a phased migration roadmap and the target architecture that supports it.",
  },
  {
    title: "Phased migration implementation support",
    body: "Supports your team through the phased implementation of the migration plan.",
  },
  {
    title: "Deployment validation and rollback planning",
    body: "Defines how each deployed change is validated and how it can be rolled back.",
  },
  {
    title: "Governance, evidence and progress reporting",
    body: "Sets up evidence collection and progress reporting for the migration programme.",
  },
];

const engagementSteps = ["Assess", "Discover", "Prioritise", "Pilot", "Plan", "Migrate", "Validate", "Govern"];

const prepareItems = [
  "The certificate authorities in use.",
  "Your estate size (approximate).",
  "Whether your deployment is cloud, on-premises or hybrid.",
  "The timeline you are working to.",
];

export default function PqcMigrationServices() {
  return (
    <>
      <PageHero
        eyebrow="PQC Migration Services"
        title="A practical path from inventory to post-quantum."
        lead="Specialist engagements that help you assess, pilot and migrate. Delivered by SerenyaX specialists, supported by CertAxis."
        status="To be confirmed"
      />
      <div className="bg-ivory">
        <div className="mx-auto max-w-6xl px-4 pb-12 sm:px-6">
          <p className="max-w-3xl text-sm leading-relaxed text-charcoal/70">
            Engagement scope and delivery are subject to SerenyaX confirmation.
          </p>
        </div>
      </div>

      <Section id="areas" eyebrow="Services" title="Engagement areas" tone="cream">
        <Grid cols={2}>
          {engagementAreas.map((a, i) => (
            <Card key={a.title} title={`${i + 1}. ${a.title}`} status="To be confirmed">
              {a.body}
            </Card>
          ))}
        </Grid>
      </Section>

      <Section id="how" eyebrow="Process" title="How an engagement runs" tone="ivory">
        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {engagementSteps.map((step, i) => (
            <li key={step} className="flex items-baseline gap-3 border-t-2 border-olive pt-4">
              <span className="text-xs font-semibold text-olive">{String(i + 1).padStart(2, "0")}</span>
              <span className="font-serif text-xl">{step}</span>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="prepare" eyebrow="Preparation" title="What you need to prepare" tone="cream">
        <ul className="max-w-3xl list-disc space-y-3 pl-5 text-base leading-relaxed text-charcoal/80">
          {prepareItems.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </Section>

      <Section id="request" tone="ivory" title="Request a PQC Readiness Assessment">
        <div className="flex flex-wrap gap-3">
          <ButtonLink to="/contact?product=certaxis&type=pqc-assessment">Request a PQC Readiness Assessment</ButtonLink>
          <ButtonLink to={demoLink} variant="ghost">
            Request a Demo
          </ButtonLink>
        </div>
      </Section>
    </>
  );
}
