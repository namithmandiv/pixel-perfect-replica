import { Link } from "@tanstack/react-router";
import { BadgeCheck, Mail, MapPin, Phone } from "lucide-react";

import { journeys } from "@/data/journeys";
import { policyPages, site, whatsappLink } from "@/data/site";
import { Logo, SocialIcon, WhatsAppIcon } from "./Brand";

const linkClass = "text-on-dark-muted transition-colors hover:text-accent";

export function Footer() {
  return (
    <footer className="relative mt-24 bg-primary text-on-dark">
      <div className="container-site grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr_1.2fr]">
        <div className="max-w-sm">
          <div className="h-14">
            <Logo tone="light" className="h-14" />
          </div>
          <p className="mt-5 text-sm leading-relaxed text-on-dark-muted">
            Private, tailor-made journeys across Sri Lanka for international travellers — thoughtfully planned by a
            local team and looked after from arrival to departure.
          </p>
          <div className="mt-6 flex gap-3">
            {(["instagram", "facebook", "youtube"] as const).map((n) => (
              <a
                key={n}
                href={site.social[n]}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Hector Voyages on ${n}`}
                className="grid h-10 w-10 place-items-center rounded-full border border-on-dark/25 text-on-dark transition-colors hover:border-accent hover:bg-accent hover:text-accent-foreground"
              >
                <SocialIcon name={n} className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h2 className="font-sans text-sm font-bold uppercase tracking-[0.18em] text-accent">Journeys</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {journeys.slice(0, 5).map((j) => (
              <li key={j.slug}>
                <Link to="/journeys/$slug" params={{ slug: j.slug }} className={linkClass}>
                  {j.title}
                </Link>
              </li>
            ))}
            <li>
              <Link to="/journeys" className={linkClass}>
                All journeys
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="font-sans text-sm font-bold uppercase tracking-[0.18em] text-accent">Explore</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li><Link to="/stays" className={linkClass}>Stays</Link></li>
            <li><Link to="/experiences" className={linkClass}>Experiences</Link></li>
            <li><Link to="/private-transport" className={linkClass}>Private Transport</Link></li>
            <li><Link to="/travel-information" className={linkClass}>Travel Information</Link></li>
            <li><Link to="/plan-your-journey" className={linkClass}>Plan Your Journey</Link></li>
          </ul>
        </div>

        <div>
          <h2 className="font-sans text-sm font-bold uppercase tracking-[0.18em] text-accent">Company</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li><Link to="/about" className={linkClass}>About us</Link></li>
            <li><Link to="/contact" className={linkClass}>Contact</Link></li>
            {policyPages.map((p) => (
              <li key={p.slug}>
                <Link to="/policies/$policy" params={{ policy: p.slug }} className={linkClass}>
                  {p.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-sans text-sm font-bold uppercase tracking-[0.18em] text-accent">Contact</h2>
          <ul className="mt-4 space-y-3 text-sm">
            <li>
              <a href={site.phoneHref} className={`flex items-center gap-2 ${linkClass}`}>
                <Phone className="h-4 w-4 shrink-0" aria-hidden="true" /> {site.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className={`flex items-center gap-2 break-all ${linkClass}`}>
                <Mail className="h-4 w-4 shrink-0" aria-hidden="true" /> {site.email}
              </a>
            </li>
            <li>
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className={`flex items-center gap-2 ${linkClass}`}>
                <WhatsAppIcon className="h-4 w-4 shrink-0" /> WhatsApp
              </a>
            </li>
            <li className="flex items-center gap-2 text-on-dark-muted">
              <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" /> {site.address}
            </li>
          </ul>
        </div>
      </div>

      {/* Placeholder for verified credentials — add only once confirmed */}
      <div className="border-t border-on-dark/15">
        <div className="container-site flex flex-col items-center gap-3 py-6 text-center sm:flex-row sm:justify-between sm:text-left">
          <p className="flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-on-dark-muted">
            <BadgeCheck className="h-4 w-4 text-accent" aria-hidden="true" /> Verified credentials
          </p>
          <div className="flex flex-wrap justify-center gap-3" aria-label="Credential placeholders">
            {[1, 2, 3].map((n) => (
              <span
                key={n}
                className="rounded-lg border border-dashed border-on-dark/30 px-4 py-2 text-xs text-on-dark-muted"
              >
                Credential {n} — to be added once confirmed
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-primary-deep">
        <div className="container-site flex flex-col gap-2 py-5 text-xs text-on-dark-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Hector Voyages. All rights reserved.</p>
          <p className="font-script text-sm text-accent">{site.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
