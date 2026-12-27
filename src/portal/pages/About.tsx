import { PageHero, Section, Grid, Card } from "../components/ui";

const beliefs = [
  { title: "Indigenous intellectual property", body: "We build and own the technology we deliver." },
  { title: "Sovereign deployment", body: "We design for organisations that need control over where their systems and data run." },
  { title: "Security-first engineering", body: "Security is considered from the start of design, not added at the end." },
  { title: "Enterprise readiness", body: "We build for the operational needs of large organisations." },
  { title: "Intelligent automation", body: "We apply automation and AI where it reduces manual work and improves decisions." },
  { title: "Digital trust", body: "We help organisations verify identities, documents and transactions with confidence." },
];

export default function About() {
  return (
    <>
      <PageHero
        eyebrow="About SerenyaX"
        title="Transform digitally. Operate intelligently. Stay secure."
        lead="SerenyaX builds indigenous technology for digital transformation and cybersecurity."
      />

      <Section id="who-we-are" eyebrow="Who we are" title="A product-led company">
        <div className="max-w-3xl space-y-5 text-lg leading-relaxed text-charcoal/80">
          <p>
            SerenyaX is a product-led company with two pillars: Digital Transformation, and Cybersecurity and Digital Trust. Our platforms and services are built to address these two areas.
          </p>
          <p>
            MarkX is a separate education technology product from SerenyaX. It serves schools, coaching institutes and testing centres, and sits outside our cybersecurity and transformation pillars.
          </p>
        </div>
      </Section>

      <Section id="what-we-believe" tone="cream" eyebrow="Principles" title="What we believe">
        <Grid cols={3}>
          {beliefs.map((b) => (
            <Card key={b.title} title={b.title}>
              {b.body}
            </Card>
          ))}
        </Grid>
      </Section>
    </>
  );
}
