import { ButtonLink, Card, Grid, PageHero, Section, demoLink } from "../components/ui";

export default function MarkX() {
  return (
    <>
      <PageHero
        eyebrow="Education Technology"
        title="Smarter assessments. Faster evaluation. Better insights."
        lead="MarkX designs printable OMR answer sheets, scans and evaluates them with computer vision, and produces results, reports and certificates."
        status="Partial"
        actions={<ButtonLink to={demoLink}>Request a Demo</ButtonLink>}
      />
      <Section>
        <p className="-mt-4 max-w-2xl text-sm leading-relaxed text-charcoal/70">
          Current release 0.2.0 (Windows). Field QA is in progress.
        </p>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-charcoal/70">
          MarkX is a separate education technology product from SerenyaX. It is not part of XyberSec or CertAxis.
        </p>
      </Section>

      <Section id="capabilities" tone="cream" eyebrow="Product" title="Capabilities">
        <Grid cols={2}>
          <Card title="OMR sheet designer" status="Implemented">
            A4 canvas with front and back pages. Multiple-choice, integer, matrix and numerical question groups. Alphabetic, numeric and date fields. Barcode and QR placeholders. OCR text boxes in English, Hindi, Marathi and Gujarati.
          </Card>
          <Card title="Scanning and evaluation" status="Implemented">
            Otsu thresholding and perspective correction from four corner markers. Bubble detection with a configurable fill threshold. Ambiguous marks are flagged for review rather than guessed.
          </Card>
          <Card title="Barcode, QR and OCR field extraction" status="Implemented">
            Barcode and QR reading via ZXing, and OCR via Tesseract. Extracted values are validated against the expected field type.
          </Card>
          <Card title="Scoring" status="Implemented">
            Configurable scores for correct, incorrect, unanswered and multiple-selected answers. Supports negative marking and multiple answer-key paper sets.
          </Card>
          <Card title="Batch processing and manual override" status="Implemented">
            Multi-threaded batch evaluation. An operator can override any detected answer.
          </Card>
          <Card title="Results, reports and certificates" status="Implemented">
            Result reports and certificate generation, including fields for NCC cadet certification.
          </Card>
          <Card title="Email and SMS broadcast of results" status="Implemented">
            Present in the desktop application. Configuration is needed before use.
          </Card>
          <Card title="Licensing" status="Implemented">
            Signed, hardware-bound licences with a self-hosted activation and renewal server.
          </Card>
        </Grid>
      </Section>

      <Section id="who-uses-markx" eyebrow="Audience" title="Who uses MarkX">
        <Grid cols={4}>
          <Card title="Schools and coaching institutes">Schools and coaching institutes that run regular tests.</Card>
          <Card title="Medical-entrance coaching">Coaching centres that run entrance-style practice tests.</Card>
          <Card title="Testing centres">Centres that run assessments at scale.</Card>
          <Card title="NCC certification">Units that need cadet certification records.</Card>
        </Grid>
      </Section>

      <Section id="platform" tone="cream" eyebrow="Platform" title="Platform">
        <ul className="max-w-2xl list-disc space-y-3 pl-5 text-charcoal/80">
          <li>Windows desktop application.</li>
          <li>Java 11, with a bundled installer.</li>
          <li>Data is stored locally in the user's application data folder.</li>
        </ul>
      </Section>

      <Section id="current-status" eyebrow="Status" title="Current status">
        <Grid cols={2}>
          <Card title="Release 0.2.0 Windows installer" status="Partial">
            The current installer is for Windows.
          </Card>
          <Card title="Field QA" status="Partial">
            Field quality assurance is in progress.
          </Card>
        </Grid>
        <p className="mt-6 max-w-2xl text-charcoal/75">
          Linux and macOS are not supported.
        </p>
      </Section>

      <Section>
        <ButtonLink to={demoLink}>Request a Demo</ButtonLink>
      </Section>
    </>
  );
}
