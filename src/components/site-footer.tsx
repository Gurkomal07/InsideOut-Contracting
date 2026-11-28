import Link from "next/link"

import { services } from "@/data/services"
import { serviceAreas, site } from "@/lib/site"

export function SiteFooter() {
  return (
    <footer className="mt-auto bg-slate-900 text-slate-300">
      <div className="mx-auto grid max-w-[100rem] gap-x-8 gap-y-5 px-5 py-8 sm:px-8 lg:px-12 md:grid-cols-2 lg:grid-cols-4">
        <address className="not-italic">
          <p className="font-display text-2xl text-white">{site.name}</p>
          <p className="mt-2 text-sm leading-5">{site.tagline}</p>
          <p className="mt-2 text-sm text-white">
            <a className="hover:text-amber-400" href={site.address.mapsHref}>
              {site.address.display}
            </a>
          </p>
          <p className="mt-1 text-sm">
            <a className="font-semibold text-white hover:text-amber-400" href={site.phone.href}>
              {site.phone.display}
            </a>
          </p>
          <p className="mt-1 text-sm">
            <a className="hover:text-white" href={site.email.href}>
              {site.email.display}
            </a>
          </p>
        </address>

        <div>
          <p className="text-xs font-semibold tracking-[0.18em] text-amber-400 uppercase">Services</p>
          <ul className="mt-2 space-y-0.5 text-sm leading-5">
            {services.map((service) => (
              <li key={service.slug}>
                <Link className="inline-flex py-0.5 leading-5 hover:text-white" href={service.href}>
                  {service.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-xs font-semibold tracking-[0.18em] text-amber-400 uppercase">Company</p>
          <ul className="mt-2 space-y-0.5 text-sm leading-5">
            <li>
              <Link className="inline-flex py-0.5 leading-5 hover:text-white" href="/services">
                All services
              </Link>
            </li>
            <li>
              <Link className="inline-flex py-0.5 leading-5 hover:text-white" href="/areas">
                Service areas
              </Link>
            </li>
            <li>
              <Link className="inline-flex py-0.5 leading-5 hover:text-white" href="/projects">
                Projects
              </Link>
            </li>
            <li>
              <Link className="inline-flex py-0.5 leading-5 hover:text-white" href="/guides">
                Guides
              </Link>
            </li>
            <li>
              <Link className="inline-flex py-0.5 leading-5 hover:text-white" href="/reviews">
                References
              </Link>
            </li>
            <li>
              <Link className="inline-flex py-0.5 leading-5 hover:text-white" href="/about">
                About
              </Link>
            </li>
            <li>
              <Link className="inline-flex py-0.5 leading-5 hover:text-white" href="/contact">
                Free quote
              </Link>
            </li>
            <li>
              <Link className="inline-flex py-0.5 leading-5 hover:text-white" href="/privacy">
                Privacy
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="text-xs font-semibold tracking-[0.18em] text-amber-400 uppercase">Office hours</p>
          <ul className="mt-2 space-y-1 text-sm leading-5">
            {site.hours.map((row) => (
              <li key={row.days}>
                <span className="block text-white">{row.days}</span>
                <span>{row.time}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-[100rem] flex-col gap-2 px-5 py-3 text-sm sm:px-8 lg:px-12 md:flex-row md:items-center md:justify-between">
          <nav aria-label="Service areas">
            <ul className="flex flex-wrap gap-x-4 gap-y-0.5">
              {serviceAreas.map((area) => (
                <li key={area.slug}>
                  <Link className="inline-flex py-0.5 leading-5 hover:text-white" href={area.href}>
                    {area.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <p>© {new Date().getFullYear()} {site.legalName}. {site.address.display}.</p>
        </div>
      </div>
    </footer>
  )
}
