import { useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import logoSolid from "@/assets/images/logo.png";
import logoWhite from "@/assets/images/logolight.png";

// The logo PNGs have a large transparent margin, so the image is enlarged and centred
// inside a fixed box, which crops the margin away.
function Logo({ src, className = "" }: { src: string; className?: string }) {
  return (
    <span className={"relative block h-11 w-[150px] overflow-hidden " + className}>
      <img src={src} alt="SerenyaX" className="absolute left-1/2 top-1/2 w-[170px] max-w-none -translate-x-1/2 -translate-y-1/2" />
    </span>
  );
}

const nav = [
  {
    label: "Digital Transformation",
    items: [
      { label: "AI-powered DMS (DSpace)", to: "/dms" },
      { label: "MarkX (OMR Evaluation)", to: "/markx" },
      { label: "Digital Transformation Services", to: "/services#transformation" },
    ],
  },
  {
    label: "Cybersecurity & Digital Trust",
    items: [
      { label: "XyberSec", to: "/xybersec" },
      { label: "CertAxis", to: "/certaxis" },
      { label: "PQC Readiness", to: "/pqc-readiness" },
      { label: "PQC Migration Services", to: "/pqc-migration-services" },
    ],
  },
];

const links = [
  { label: "Services", to: "/services" },
  { label: "Industries", to: "/industries" },
  { label: "Resources", to: "/resources" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
];

export default function Layout() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-40 border-b border-softgrey bg-ivory/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <Link to="/" aria-label="SerenyaX home"><Logo src={logoSolid} /></Link>
          <nav className="hidden items-center gap-6 lg:flex" aria-label="Main">
            {nav.map((group) => (
              <div key={group.label} className="group relative">
                <button className="min-h-11 py-2 text-sm font-medium text-charcoal/80 hover:text-charcoal" aria-haspopup="true">
                  {group.label}
                </button>
                <div className="invisible absolute left-0 top-full w-72 rounded-xl border border-softgrey bg-white p-2 opacity-0 shadow-lg transition group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                  {group.items.map((item) => (
                    <Link key={item.to} to={item.to} className="block rounded-lg px-3 py-2.5 text-sm hover:bg-cream">
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
            {links.map((l) => (
              <NavLink key={l.to} to={l.to} className="min-h-11 py-2 text-sm font-medium text-charcoal/80 hover:text-charcoal">
                {l.label}
              </NavLink>
            ))}
          </nav>
          <button
            className="flex h-11 w-11 items-center justify-center rounded-lg lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <span className="text-2xl">{open ? "×" : "≡"}</span>
          </button>
        </div>
        {open && (
          <nav className="border-t border-softgrey bg-ivory px-4 py-4 lg:hidden" aria-label="Mobile">
            {nav.map((group) => (
              <div key={group.label} className="mb-4">
                <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-charcoal/50">{group.label}</p>
                {group.items.map((item) => (
                  <Link key={item.to} to={item.to} className="block min-h-11 py-2.5 text-base">{item.label}</Link>
                ))}
              </div>
            ))}
            {links.map((l) => (
              <Link key={l.to} to={l.to} className="block min-h-11 py-2.5 text-base">{l.label}</Link>
            ))}
          </nav>
        )}
      </header>

      <main key={location.pathname} className="flex-1">
        <Outlet />
      </main>

      <footer className="border-t border-softgrey bg-charcoal text-ivory">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-4">
          <div>
            <Logo src={logoWhite} />
            <p className="mt-3 text-sm text-ivory/70">Transform digitally. Operate intelligently. Stay secure.</p>
          </div>
          <div>
            <p className="text-sm font-semibold">Digital Transformation</p>
            <ul className="mt-3 space-y-2 text-sm text-ivory/70">
              <li><Link to="/dms">AI-powered DMS</Link></li>
              <li><Link to="/markx">MarkX</Link></li>
            </ul>
          </div>
          <div>
            <p className="text-sm font-semibold">Cybersecurity & Digital Trust</p>
            <ul className="mt-3 space-y-2 text-sm text-ivory/70">
              <li><Link to="/xybersec">XyberSec</Link></li>
              <li><Link to="/certaxis">CertAxis</Link></li>
              <li><Link to="/pqc-readiness">PQC Readiness</Link></li>
              <li><Link to="/pqc-migration-services">PQC Migration Services</Link></li>
            </ul>
          </div>
          <div>
            <p className="text-sm font-semibold">Company</p>
            <ul className="mt-3 space-y-2 text-sm text-ivory/70">
              <li><Link to="/services">Services</Link></li>
              <li><Link to="/about">About</Link></li>
              <li><Link to="/contact">Contact</Link></li>
              <li><a href="mailto:info@serenyax.com">info@serenyax.com</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-ivory/10 px-4 py-5 text-center text-xs text-ivory/50 sm:px-6">
          © SerenyaX. Product capabilities are shown with their current maturity. Figures and features marked Roadmap, Specified or To be confirmed are not generally available.
        </div>
      </footer>
    </div>
  );
}
