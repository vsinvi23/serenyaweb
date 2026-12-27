import { ButtonLink, Card, Grid, Section, StatusBadge, demoLink } from "../components/ui";

function ShieldMark() {
  // Original SerenyaX mark: a simple shield with a padlock, drawn in the brand terracotta.
  return (
    <svg viewBox="0 0 200 240" className="h-full w-full" aria-hidden="true">
      <path d="M100 8 L184 38 V112 C184 172 146 212 100 232 C54 212 16 172 16 112 V38 Z" fill="#D97757" opacity="0.12" />
      <path d="M100 22 L170 48 V112 C170 164 140 198 100 216 C60 198 30 164 30 112 V48 Z" fill="none" stroke="#D97757" strokeWidth="3" />
      <rect x="78" y="110" width="44" height="36" rx="6" fill="#D97757" />
      <path d="M86 110 V96 C86 82 114 82 114 96 V110" fill="none" stroke="#D97757" strokeWidth="6" strokeLinecap="round" />
      <circle cx="100" cy="126" r="5" fill="#FAF9F5" />
    </svg>
  );
}

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="bg-ivory pt-16 pb-20 md:pt-24 md:pb-28">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-terracotta">
              Sovereign Cybersecurity. Intelligent Digital Trust.
            </p>
            <h1 className="mt-5 font-serif text-5xl leading-[1.05] md:text-6xl">
              Security that puts you <span className="text-terracotta">in control.</span>
            </h1>
            <p className="mt-4 font-serif text-2xl text-charcoal/90">Know Before You&rsquo;re Known.</p>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-charcoal/75">
              Indigenous cybersecurity platforms. Intelligent protection. Sovereign digital infrastructure.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink to="#solutions">Explore Our Solutions</ButtonLink>
              <ButtonLink to={demoLink} variant="ghost">Request a Demo</ButtonLink>
            </div>
          </div>
          <div className="mx-auto h-72 w-72 md:h-96 md:w-96" aria-hidden="true">
            <ShieldMark />
          </div>
        </div>
      </section>

      {/* Pillars */}
      <Section id="pillars" tone="cream" eyebrow="Two strategic pillars" title="One company, two ways we make you stronger">
        <Grid cols={2}>
          <article className="rounded-2xl border border-softgrey bg-white p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-olive">Pillar A</p>
            <h3 className="mt-3 font-serif text-3xl">Digital Transformation</h3>
            <p className="mt-4 leading-relaxed text-charcoal/75">
              AI-powered document management on an open-source foundation, a separate education technology product for OMR assessment, and services to modernise how your organisation works.
            </p>
            <div className="mt-6"><ButtonLink to="/services#transformation" variant="ghost">Explore digital transformation</ButtonLink></div>
          </article>
          <article className="rounded-2xl border border-softgrey bg-white p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-terracotta">Pillar B</p>
            <h3 className="mt-3 font-serif text-3xl">Cybersecurity &amp; Digital Trust</h3>
            <p className="mt-4 leading-relaxed text-charcoal/75">
              XyberSec, an integrated security operations platform, and CertAxis, certificate lifecycle management and PKI, with a practical path to post-quantum readiness.
            </p>
            <div className="mt-6"><ButtonLink to="/services#security" variant="ghost">Explore cybersecurity</ButtonLink></div>
          </article>
        </Grid>
      </Section>

      {/* Products */}
      <Section id="solutions" eyebrow="Our products" title="Four products, one company">
        <Grid cols={4}>
          <Card title="AI-powered DMS" status="To be confirmed"
            footer={<ButtonLink to="/dms" variant="ghost">Learn more</ButtonLink>}>
            Document management built on DSpace, with an AI layer that is being confirmed.
          </Card>
          <Card title="MarkX" status="Partial"
            footer={<ButtonLink to="/markx" variant="ghost">Learn more</ButtonLink>}>
            OMR answer-sheet design, scanning and evaluation for schools and testing centres.
          </Card>
          <Card title="XyberSec" status="To be launched"
            footer={<ButtonLink to="/xybersec" variant="ghost">Explore XyberSec</ButtonLink>}>
            Unified security platform: SIEM, DLP, vulnerability management, UEBA, XDR, EDR, NDR, SOAR and an AI copilot.
          </Card>
          <Card title="CertAxis" status="Partial"
            footer={<ButtonLink to="/certaxis" variant="ghost">Explore CertAxis</ButtonLink>}>
            Discover, issue, renew and audit certificates, with a built-in CA, ACME and PKI.
          </Card>
        </Grid>
      </Section>

      {/* Differentiators */}
      <Section tone="cream" eyebrow="Why SerenyaX" title="Our differentiators">
        <Grid cols={4}>
          <Card title="Indigenous IP">Designed and built in India.</Card>
          <Card title="Sovereign by Design">On-premises and air-gap friendly deployment.</Card>
          <Card title="Security-First Engineering">Signed licences, MFA and audit trails.</Card>
          <Card title="Automation at the Core">Discover, decide and act, with people in control.</Card>
        </Grid>
      </Section>

      {/* PQC */}
      <Section tone="charcoal" eyebrow="Post-quantum readiness" title="Prepare your cryptography for what comes next">
        <p className="max-w-2xl leading-relaxed text-ivory/80">
          Know which certificates and keys you have and which algorithms they use. Then move the highest-risk assets first, with a phased plan you can track.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink to="/pqc-readiness">Explore PQC Readiness</ButtonLink>
          <ButtonLink to="/pqc-migration-services" variant="ghost">PQC Migration Services</ButtonLink>
        </div>
        <p className="mt-6 text-sm text-ivory/60">
          PQC capabilities in CertAxis are <StatusBadge status="Partial" /> today. Automated enterprise-wide migration is not yet offered.
        </p>
      </Section>

      {/* Services */}
      <Section id="services" eyebrow="Professional services" title="Engineering and advisory, delivered by SerenyaX">
        <Grid cols={3}>
          <Card title="Digital transformation" status="To be confirmed">Consulting, AI integration, document management and workflow modernisation.</Card>
          <Card title="Security assessment and architecture" status="To be confirmed">VAPT, security architecture and deployment of the SerenyaX platforms.</Card>
          <Card title="PKI and PQC" status="To be confirmed">PKI consulting, certificate lifecycle implementation and PQC migration planning.</Card>
        </Grid>
        <div className="mt-8"><ButtonLink to="/services" variant="ghost">See all services</ButtonLink></div>
      </Section>

      {/* Industries */}
      <Section tone="cream" eyebrow="Industries" title="Built for regulated and critical environments">
        <p className="max-w-3xl leading-relaxed text-charcoal/75">
          Banking and financial services, government and public sector, critical infrastructure, healthcare, IT and ITeS, managed security providers and education.
        </p>
        <div className="mt-6"><ButtonLink to="/industries" variant="ghost">View industries</ButtonLink></div>
      </Section>

      {/* Final CTA */}
      <Section tone="charcoal">
        <div className="max-w-3xl">
          <h2 className="font-serif text-4xl leading-tight">Build a more secure, self-reliant digital India.</h2>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink to={demoLink}>Request a Product Demo</ButtonLink>
            <ButtonLink to="/contact" variant="ghost">Talk to Our Experts</ButtonLink>
          </div>
        </div>
      </Section>
    </>
  );
}
