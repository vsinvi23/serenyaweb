import { FormEvent, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { PageHero, Section } from "../components/ui";

const products = [
  { value: "xybersec", label: "XyberSec: unified cybersecurity platform" },
  { value: "certaxis", label: "CertAxis: certificate lifecycle management" },
  { value: "dms", label: "AI-powered DMS (DSpace-based)" },
  { value: "markx", label: "MarkX: OMR evaluation" },
  { value: "multiple", label: "Multiple products" },
  { value: "general", label: "General consultation" },
];

const types = [
  { value: "demo", label: "Request a product demo" },
  { value: "general", label: "General enquiry" },
  { value: "pqc-assessment", label: "PQC readiness assessment" },
];

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Contact() {
  const [params] = useSearchParams();
  const initialProduct = params.get("product") ?? "multiple";
  const initialType = params.get("type") ?? "demo";

  const [form, setForm] = useState({
    name: "", company: "", email: "", phone: "", designation: "",
    product: initialProduct, type: initialType, message: "", consent: false,
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [ready, setReady] = useState(false);

  const subject = useMemo(() => {
    const p = products.find((x) => x.value === form.product)?.label ?? form.product;
    const t = types.find((x) => x.value === form.type)?.label ?? form.type;
    return `${t}: ${p}`;
  }, [form.product, form.type]);

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = "Enter your full name.";
    if (!form.company.trim()) e.company = "Enter your company name.";
    if (!emailRe.test(form.email)) e.email = "Enter a valid business email address.";
    if (!form.consent) e.consent = "Please confirm consent to be contacted.";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const onSubmit = (ev: FormEvent) => {
    ev.preventDefault();
    setReady(false);
    if (!validate()) return;
    const body = [
      `Name: ${form.name}`, `Company: ${form.company}`, `Email: ${form.email}`,
      `Phone: ${form.phone}`, `Designation: ${form.designation}`, "", form.message,
    ].join("\n");
    window.location.href = `mailto:info@serenyax.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setReady(true);
  };

  const field = (id: keyof typeof form, label: string, type = "text", required = false) => (
    <label className="block">
      <span className="text-sm font-medium">{label}{required && " *"}</span>
      <input
        type={type}
        value={String(form[id])}
        onChange={(e) => setForm({ ...form, [id]: e.target.value })}
        className="mt-1 w-full min-h-11 rounded-lg border border-softgrey bg-white px-3 py-2 focus:border-terracotta focus:outline-none"
        aria-invalid={!!errors[id]}
        aria-describedby={errors[id] ? `${id}-err` : undefined}
      />
      {errors[id] && <span id={`${id}-err`} className="mt-1 block text-sm text-red-700">{errors[id]}</span>}
    </label>
  );

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Talk to our team."
        lead="Request a product demo, a PQC readiness assessment or a general consultation."
      />
      <Section>
        <form onSubmit={onSubmit} noValidate className="grid gap-6 md:grid-cols-2" aria-label="Enquiry form">
          {field("name", "Full name", "text", true)}
          {field("company", "Company name", "text", true)}
          {field("email", "Business email", "email", true)}
          {field("phone", "Phone number")}
          {field("designation", "Designation")}
          <label className="block">
            <span className="text-sm font-medium">Product of interest</span>
            <select value={form.product} onChange={(e) => setForm({ ...form, product: e.target.value })}
              className="mt-1 w-full min-h-11 rounded-lg border border-softgrey bg-white px-3 py-2">
              {products.map((p) => <option key={p.value} value={p.value}>{p.label}</option>)}
            </select>
          </label>
          <label className="block">
            <span className="text-sm font-medium">Enquiry type</span>
            <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}
              className="mt-1 w-full min-h-11 rounded-lg border border-softgrey bg-white px-3 py-2">
              {types.map((t) => <option key={t.value} value={t.value}>{t.label}</option>)}
            </select>
          </label>
          <label className="block md:col-span-2">
            <span className="text-sm font-medium">Message or requirements</span>
            <textarea rows={5} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })}
              className="mt-1 w-full rounded-lg border border-softgrey bg-white px-3 py-2" />
          </label>
          <div className="md:col-span-2">
            <label className="flex items-start gap-3 text-sm">
              <input type="checkbox" checked={form.consent} onChange={(e) => setForm({ ...form, consent: e.target.checked })}
                className="mt-1 h-5 w-5" aria-invalid={!!errors.consent} />
              <span>I agree that SerenyaX may contact me about this enquiry.</span>
            </label>
            {errors.consent && <span className="mt-1 block text-sm text-red-700">{errors.consent}</span>}
          </div>
          <div className="md:col-span-2">
            <button type="submit" className="min-h-11 rounded-lg bg-terracotta px-6 py-2.5 text-sm font-semibold text-white hover:bg-terracotta/90">
              Prepare enquiry email
            </button>
            {ready && (
              <p className="mt-4 text-sm text-charcoal/75" role="status">
                Your email app should open with the enquiry filled in. Check that it was sent from your own mail client. If nothing opens, email <a className="underline" href="mailto:info@serenyax.com">info@serenyax.com</a> directly.
              </p>
            )}
            <p className="mt-4 text-xs text-charcoal/60">
              This form does not store or send your enquiry itself yet. A secure form backend is not configured, so it opens your email app instead.
            </p>
          </div>
        </form>
      </Section>
    </>
  );
}
