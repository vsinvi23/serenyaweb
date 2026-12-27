import { ButtonLink, Card, Grid, PageHero, Section, demoLink } from "../components/ui";

const dspaceFeatures: { title: string; body: string }[] = [
  { title: "Dublin Core metadata", body: "Metadata fields follow Dublin Core and can be extended per field, with visibility set for each field." },
  { title: "Configurable workflows", body: "Submission and editing workflows can be configured." },
  { title: "Advanced search", body: "Search is backed by Solr-based indexing." },
  { title: "Group-based access control", body: "Access is managed by group, with embargo and release schedules." },
  { title: "OAI-PMH harvesting", body: "Repository metadata can be harvested over OAI-PMH." },
  { title: "DOI and handle identifiers", body: "Items can carry DOI and handle identifiers." },
  { title: "Researcher and institution identifiers", body: "Integrations with ORCID, OpenAIRE and ROR." },
  { title: "Interface in 22 languages", body: "The user interface is available in 22 languages." },
  { title: "Community-based open source", body: "DSpace is released under a BSD licence and stewarded with LYRASIS." },
];

const aiCapabilities: { title: string; body: string }[] = [
  { title: "AI classification of incoming documents", body: "Planned: sort incoming documents into categories automatically." },
  { title: "Metadata extraction with OCR", body: "Planned: read document text with OCR and propose metadata values." },
  { title: "Semantic and natural-language search", body: "Planned: search by meaning and by plain-language questions." },
  { title: "AI summarisation and question answering", body: "Planned: summarise documents and answer questions across them." },
  { title: "Duplicate and near-duplicate detection", body: "Planned: flag exact and near-identical documents." },
  { title: "AI-assisted workflow routing", body: "Planned: suggest routing and approval steps for review." },
  { title: "Retention and compliance flagging", body: "Planned: flag documents that may need retention or compliance review." },
];

const audiences = [
  { title: "Government", body: "Ministries and agencies that manage large volumes of official records." },
  { title: "Education", body: "Universities and schools that hold theses, course material and admin files." },
  { title: "Research institutions", body: "Labs and institutes that publish and preserve research outputs." },
  { title: "Enterprises", body: "Organisations with large document estates spread across teams." },
];

export default function Dms() {
  return (
    <>
      <PageHero
        eyebrow="Digital Transformation"
        title="Intelligent document management for enterprises."
        lead="A modern document management system on DSpace, the open-source repository platform, with an AI layer for classification, search and summarisation."
        status="Partial"
        actions={<ButtonLink to={demoLink}>Request a Demo</ButtonLink>}
      />
      <Section>
        <p className="-mt-4 max-w-2xl text-sm leading-relaxed text-charcoal/70">
          DSpace core features are documented. The AI layer is in planning and needs confirmation before launch.
        </p>
      </Section>

      <Section id="built-on-dspace" tone="cream" eyebrow="DSpace" title="Built on DSpace">
        <p className="mb-8 max-w-2xl text-charcoal/75">
          These features come from the DSpace documentation. They are part of DSpace itself, not of the SerenyaX AI layer.
        </p>
        <Grid cols={3}>
          {dspaceFeatures.map((f) => (
            <Card key={f.title} title={f.title} status="To be confirmed">
              {f.body}
            </Card>
          ))}
        </Grid>
      </Section>

      <Section id="ai-layer" eyebrow="SerenyaX" title="AI-driven layer">
        <p className="max-w-3xl text-charcoal/75">
          These AI capabilities are SerenyaX's planned layer on top of DSpace. DSpace itself does not provide them, and each one must be confirmed before it is offered.
        </p>
        <div className="mt-8 rounded-3xl border border-dashed border-terracotta/60 p-4 md:p-6">
          <Grid cols={2}>
            {aiCapabilities.map((c) => (
              <Card key={c.title} title={c.title} status="To be confirmed">
                {c.body}
              </Card>
            ))}
          </Grid>
        </div>
      </Section>

      <Section id="who-its-for" tone="cream" eyebrow="Audience" title="Who it is for">
        <Grid cols={4}>
          {audiences.map((a) => (
            <Card key={a.title} title={a.title}>
              {a.body}
            </Card>
          ))}
        </Grid>
      </Section>

      <Section>
        <div className="flex flex-wrap gap-3">
          <ButtonLink to={demoLink}>Request a Demo</ButtonLink>
          <ButtonLink to="/contact?product=multiple&type=general" variant="ghost">
            Talk to our experts
          </ButtonLink>
        </div>
      </Section>
    </>
  );
}
