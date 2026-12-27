import { Card, Grid, PageHero, Section } from "../components/ui";

const industries = [
  { title: "BFSI", body: "Banks and financial institutions need document records and security controls they can account for." },
  { title: "Government and public sector", body: "Public bodies need secure, long-lived records and controlled access to them." },
  { title: "Critical infrastructure", body: "Operators need security controls that protect operational data and keep essential services running." },
  { title: "Healthcare", body: "Providers need protected patient records and a clear trail for every document." },
  { title: "IT and ITeS", body: "Service providers need consistent security and document handling across client work." },
  { title: "Managed security providers", body: "Providers need tools they can deploy and operate across many client environments." },
  { title: "Education", body: "Institutions need reliable records of assessments, certificates and research documents." },
];

export default function Industries() {
  return (
    <>
      <PageHero
        eyebrow="Industries"
        title="Built for organisations that cannot afford downtime or data loss."
        lead="Our platforms and services are designed for regulated and critical environments."
      />
      <Section tone="cream">
        <Grid cols={3}>
          {industries.map((i) => (
            <Card key={i.title} title={i.title}>
              {i.body}
            </Card>
          ))}
        </Grid>
      </Section>
    </>
  );
}
