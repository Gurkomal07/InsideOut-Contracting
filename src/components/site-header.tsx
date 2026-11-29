"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { ChevronDown, Menu, Phone, X } from "lucide-react"

import { buttonClass } from "@/components/button-styles"
import { ServiceIconMark } from "@/components/service-icon"
import type { ServiceSlug } from "@/data/catalog"
import type { ServiceIcon } from "@/data/services"
import { site } from "@/lib/site"

export type HeaderService = {
  href: string
  slug: ServiceSlug
  name: string
  cardText: string
  icon: ServiceIcon
}

export type HeaderArea = {
  href: string
  slug: string
  name: string
}

const links = [
  { href: "/projects", label: "Projects" },
  { href: "/guides", label: "Guides" },
  { href: "/about", label: "About" },
] as const

export function SiteHeader({
  services,
  areas,
}: {
  services: readonly HeaderService[]
  areas: readonly HeaderArea[]
}) {
  const pathname = usePathname()
  const router = useRouter()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)
  const [areasOpen, setAreasOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const servicesRef = useRef<HTMLDivElement>(null)
  const areasRef = useRef<HTMLDivElement>(null)

  function go(href: string) {
    setServicesOpen(false)
    setAreasOpen(false)
    setMobileOpen(false)
    router.push(href)
  }

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : ""
    return () => {
      document.body.style.overflow = ""
    }
  }, [mobileOpen])

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setServicesOpen(false)
        setAreasOpen(false)
        setMobileOpen(false)
      }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [])

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 8)
    }
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    if (!servicesOpen && !areasOpen) return
    function onPointer(event: MouseEvent) {
      const target = event.target as Node
      if (servicesOpen && !servicesRef.current?.contains(target)) setServicesOpen(false)
      if (areasOpen && !areasRef.current?.contains(target)) setAreasOpen(false)
    }
    document.addEventListener("mousedown", onPointer)
    return () => document.removeEventListener("mousedown", onPointer)
  }, [servicesOpen, areasOpen])

  return (
    <>
      <header className="sticky top-0 z-50 text-slate-900">
        <div className="hidden border-b border-slate-800 bg-slate-900 text-[11px] text-slate-200 sm:text-xs lg:block">
          <div className="mx-auto max-w-[100rem] px-5 py-2 sm:px-8 lg:px-12 lg:grid lg:grid-cols-3 lg:items-center lg:gap-4 lg:py-1.5">
            <p className="hidden leading-snug sm:block">
              Licensed & insured · WCB covered
            </p>
            <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 lg:contents">
              <p className="hidden leading-snug sm:block lg:text-center">
                Monday–Saturday, 8 a.m.–8 p.m. · Sunday closed
              </p>
              <a
                className="ml-auto inline-flex min-h-11 items-center font-semibold text-white hover:text-amber-300 sm:ml-0 lg:min-h-0 lg:justify-end"
                href={site.phone.href}
              >
                Call {site.phone.display}
              </a>
            </div>
          </div>
        </div>
        <div
          className={`border-b border-slate-200 bg-white transition-shadow duration-300 ${scrolled ? "shadow-md shadow-slate-900/5" : "shadow-sm shadow-slate-900/5"}`}
        >
        <div className="mx-auto flex h-16 max-w-[100rem] items-center justify-between gap-3 px-5 sm:px-8 lg:px-12 lg:h-[4.5rem]">
          <Link href="/" className="group flex min-w-0 items-center gap-3">
            <span className="flex h-10 items-end gap-0.5" aria-hidden="true">
              <span className="h-4 w-1 origin-bottom rounded-sm bg-slate-900 transition duration-300 group-hover:scale-y-110" />
              <span className="h-6 w-1 origin-bottom rounded-sm bg-amber-600 transition duration-300 group-hover:scale-y-125" />
              <span className="h-5 w-1 origin-bottom rounded-sm bg-slate-900 transition duration-300 group-hover:scale-y-110" />
              <span className="h-7 w-1 origin-bottom rounded-sm bg-amber-600 transition delay-75 duration-300 group-hover:scale-y-125" />
              <span className="h-4 w-1 origin-bottom rounded-sm bg-slate-900 transition duration-300 group-hover:scale-y-110" />
            </span>
            <span className="min-w-0">
              <span className="block font-display text-lg leading-none tracking-tight whitespace-nowrap sm:text-xl">
                {site.shortName}
              </span>
              <span className="mt-0.5 block font-display text-sm leading-none tracking-tight whitespace-nowrap text-slate-800 sm:text-base">
                Contracting
              </span>
            </span>
          </Link>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
            <Link
              href="/"
              className="rounded-md px-3 py-2 text-sm font-medium text-slate-800 transition duration-200 ease-out hover:bg-slate-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
              onClick={(event) => {
                event.preventDefault()
                go("/")
              }}
            >
              Home
            </Link>
            <div className="relative" ref={servicesRef}>
              <button
                type="button"
                className="inline-flex items-center gap-1 rounded-md px-3 py-2 text-sm font-medium text-slate-800 transition duration-200 ease-out hover:bg-slate-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
                aria-expanded={servicesOpen}
                aria-haspopup="true"
                aria-controls="services-menu"
                onClick={() => {
                  setAreasOpen(false)
                  setServicesOpen((open) => !open)
                }}
              >
                Services
                <ChevronDown
                  className={`h-4 w-4 transition duration-200 ${servicesOpen ? "rotate-180" : ""}`}
                  aria-hidden="true"
                />
              </button>
              {servicesOpen ? (
                <div id="services-menu" className="menu-in absolute left-0 top-full z-50 w-[min(24rem,calc(100vw-2rem))] pt-2">
                  <ul className="rounded-lg border border-slate-200 bg-white p-2 text-slate-900 shadow-xl">
                    {services.map((service) => (
                      <li key={service.href} className="rounded-md px-3 py-3 transition duration-150 ease-out hover:bg-amber-50">
                        <Link
                          href={service.href}
                          className="flex gap-3"
                          onClick={(event) => {
                            event.preventDefault()
                            go(service.href)
                          }}
                        >
                          <ServiceIconMark name={service.icon} className="mt-0.5 h-5 w-5 text-amber-700" />
                          <span>
                            <span className="block text-sm font-semibold">{service.name}</span>
                            <span className="mt-0.5 block text-xs leading-5 text-slate-600">
                              {service.cardText}
                            </span>
                          </span>
                        </Link>
                      </li>
                    ))}
                    <li className="mt-1 border-t border-slate-200 pt-1">
                      <Link
                        href="/services"
                        className="block rounded-md px-3 py-2 text-sm font-semibold text-amber-800 hover:bg-slate-50"
                        onClick={(event) => {
                          event.preventDefault()
                          go("/services")
                        }}
                      >
                        All services
                      </Link>
                    </li>
                  </ul>
                </div>
              ) : null}
            </div>
            <div className="relative" ref={areasRef}>
              <button
                type="button"
                className="inline-flex items-center gap-1 rounded-md px-3 py-2 text-sm font-medium text-slate-800 transition duration-200 ease-out hover:bg-slate-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
                aria-expanded={areasOpen}
                aria-haspopup="true"
                aria-controls="areas-menu"
                onClick={() => {
                  setServicesOpen(false)
                  setAreasOpen((open) => !open)
                }}
              >
                Areas
                <ChevronDown
                  className={`h-4 w-4 transition duration-200 ${areasOpen ? "rotate-180" : ""}`}
                  aria-hidden="true"
                />
              </button>
              {areasOpen ? (
                <div id="areas-menu" className="menu-in absolute left-0 top-full z-50 w-[min(16rem,calc(100vw-2rem))] pt-2">
                  <ul className="rounded-lg border border-slate-200 bg-white p-2 text-slate-900 shadow-xl">
                    {areas.map((area) => (
                      <li key={area.href}>
                        <Link
                          href={area.href}
                          className="block rounded-md px-3 py-2.5 text-sm font-semibold transition duration-150 ease-out hover:bg-amber-50 hover:text-amber-800"
                          onClick={(event) => {
                            event.preventDefault()
                            go(area.href)
                          }}
                        >
                          {area.name}
                        </Link>
                      </li>
                    ))}
                    <li className="mt-1 border-t border-slate-200 pt-1">
                      <Link
                        href="/areas"
                        className="block rounded-md px-3 py-2 text-sm font-semibold text-amber-800 hover:bg-slate-50"
                        onClick={(event) => {
                          event.preventDefault()
                          go("/areas")
                        }}
                      >
                        All service areas
                      </Link>
                    </li>
                  </ul>
                </div>
              ) : null}
            </div>
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-md px-3 py-2 text-sm font-medium transition duration-200 ease-out hover:bg-slate-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600 ${pathname === link.href ? "bg-amber-50 text-amber-800" : "text-slate-800"}`}
                onClick={(event) => {
                  event.preventDefault()
                  go(link.href)
                }}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Link href="/contact" className={buttonClass("primary", "hidden px-4 py-2.5 lg:inline-flex")}>
              Get a Free Quote
            </Link>
            <button
              type="button"
              className="inline-flex h-11 w-11 items-center justify-center rounded-md text-slate-900 transition duration-150 ease-out hover:bg-slate-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600 lg:hidden"
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              onClick={() => setMobileOpen((open) => !open)}
            >
              <span className="sr-only">{mobileOpen ? "Close menu" : "Open menu"}</span>
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
        </div>

        {mobileOpen ? (
          <div id="mobile-menu" className="menu-in border-t border-slate-200 bg-white text-slate-900 lg:hidden">
            <div className="max-h-[calc(100dvh-13.25rem)] space-y-6 overflow-y-auto overscroll-contain px-5 py-5 pb-6 sm:px-8 lg:px-12">
              <Link
                href="/"
                className="inline-flex min-h-11 items-center text-xs font-semibold tracking-[0.18em] text-amber-700 uppercase"
                onClick={(event) => {
                  event.preventDefault()
                  go("/")
                }}
              >
                Home
              </Link>
              <div>
                <p className="text-xs font-semibold tracking-[0.18em] text-amber-700 uppercase">Services</p>
                <ul className="mt-3 space-y-1">
                  {services.map((service) => (
                    <li key={service.href}>
                      <Link
                        href={service.href}
                        className="flex min-h-11 items-center rounded-md px-2 py-2 text-sm font-medium transition duration-150 ease-out hover:bg-slate-100"
                        onClick={(event) => {
                          event.preventDefault()
                          go(service.href)
                        }}
                      >
                        {service.name}
                      </Link>
                    </li>
                  ))}
                  <li>
                    <Link
                      href="/services"
                      className="flex min-h-11 items-center rounded-md px-2 py-2 text-sm font-semibold text-amber-800 hover:bg-slate-100"
                      onClick={(event) => {
                        event.preventDefault()
                        go("/services")
                      }}
                    >
                      All services
                    </Link>
                  </li>
                </ul>
              </div>
              <div>
                <p className="text-xs font-semibold tracking-[0.18em] text-amber-700 uppercase">Areas</p>
                <ul className="mt-3 space-y-1">
                  {areas.map((area) => (
                    <li key={area.href}>
                      <Link
                        href={area.href}
                        className="flex min-h-11 items-center rounded-md px-2 py-2 text-sm font-medium transition duration-150 ease-out hover:bg-slate-100"
                        onClick={(event) => {
                          event.preventDefault()
                          go(area.href)
                        }}
                      >
                        {area.name}
                      </Link>
                    </li>
                  ))}
                  <li>
                    <Link
                      href="/areas"
                      className="flex min-h-11 items-center rounded-md px-2 py-2 text-sm font-semibold text-amber-800 hover:bg-slate-100"
                      onClick={(event) => {
                        event.preventDefault()
                        go("/areas")
                      }}
                    >
                      All service areas
                    </Link>
                  </li>
                </ul>
              </div>
              <ul className="space-y-1 border-t border-slate-200 pt-4">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="flex min-h-11 items-center rounded-md px-2 py-2 text-sm font-medium transition duration-150 ease-out hover:bg-slate-100"
                      onClick={(event) => {
                        event.preventDefault()
                        go(link.href)
                      }}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ) : null}
      </header>

      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/95 px-5 py-3 backdrop-blur md:hidden">
        <div className="grid grid-cols-2 gap-2">
          <a href={site.phone.href} className={buttonClass("secondary", "px-3")}>
            <Phone className="h-4 w-4" aria-hidden="true" />
            Call
          </a>
          <Link href="/contact" className={buttonClass("primary", "px-3")}>
            Free quote
          </Link>
        </div>
      </div>
    </>
  )
}
