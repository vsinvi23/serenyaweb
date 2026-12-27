import { ReactNode } from "react";
import { Link } from "react-router-dom";
import { Status, statusStyle } from "../data/status";

export function Section({ id, eyebrow, title, children, tone = "ivory" }: {
  id?: string; eyebrow?: string; title?: string; children: ReactNode; tone?: "ivory" | "cream" | "charcoal";
}) {
  const bg = tone === "cream" ? "bg-cream" : tone === "charcoal" ? "bg-charcoal text-ivory" : "bg-ivory";
  return (
    <section id={id} className={`${bg} py-10 md:py-14`}>
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {eyebrow && <p className="text-xs font-semibold uppercase tracking-[0.16em] text-terracotta">{eyebrow}</p>}
        {title && <h2 className="mt-3 font-serif text-3xl md:text-4xl leading-tight">{title}</h2>}
        <div className={title || eyebrow ? "mt-8" : ""}>{children}</div>
      </div>
    </section>
  );
}

export function PageHero({ eyebrow, title, lead, actions, status }: {
  eyebrow: string; title: string; lead: string; actions?: ReactNode; status?: Status;
}) {
  return (
    <section className="bg-ivory pt-12 pb-10 md:pt-16 md:pb-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-terracotta">{eyebrow}</p>
        <h1 className="mt-4 max-w-4xl font-serif text-4xl md:text-6xl leading-[1.05]">{title}</h1>
        <p className="mt-6 max-w-2xl text-lg text-charcoal/75 leading-relaxed">{lead}</p>
        {status && <div className="mt-6"><StatusBadge status={status} /></div>}
        {actions && <div className="mt-8 flex flex-wrap gap-3">{actions}</div>}
      </div>
    </section>
  );
}

export function StatusBadge({ status }: { status: Status }) {
  return (
    <span className={`inline-block rounded-full border px-3 py-1 text-xs font-medium ${statusStyle[status]}`}>
      {status}
    </span>
  );
}

export function Card({ title, children, status, footer }: {
  title: string; children?: ReactNode; status?: Status; footer?: ReactNode;
}) {
  return (
    <article className="flex flex-col rounded-2xl border border-softgrey bg-white p-6 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <h3 className="font-serif text-xl leading-snug">{title}</h3>
        {status && <StatusBadge status={status} />}
      </div>
      {children && <div className="mt-3 text-sm leading-relaxed text-charcoal/75">{children}</div>}
      {footer && <div className="mt-5">{footer}</div>}
    </article>
  );
}

export function Grid({ cols = 3, children }: { cols?: 2 | 3 | 4; children: ReactNode }) {
  const c = cols === 2 ? "md:grid-cols-2" : cols === 4 ? "md:grid-cols-2 lg:grid-cols-4" : "md:grid-cols-2 lg:grid-cols-3";
  return <div className={`grid gap-5 grid-cols-1 ${c}`}>{children}</div>;
}

export function ButtonLink({ to, children, variant = "primary" }: {
  to: string; children: ReactNode; variant?: "primary" | "ghost";
}) {
  const cls = variant === "primary"
    ? "bg-terracotta text-white hover:bg-terracotta/90"
    : "border border-charcoal/30 text-charcoal hover:bg-charcoal hover:text-ivory";
  return (
    <Link to={to} className={`inline-flex min-h-11 items-center rounded-lg px-5 py-2.5 text-sm font-semibold transition-colors ${cls}`}>
      {children}
    </Link>
  );
}

export const demoLink = "/contact?product=multiple&type=demo";
