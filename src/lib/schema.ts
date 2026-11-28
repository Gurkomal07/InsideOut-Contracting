import type { ServiceArea } from "@/data/areas"
import { serviceAreas } from "@/data/areas"
import type { Guide } from "@/data/guides"
import type { LocalServicePage } from "@/data/local-pages"
import { projects } from "@/data/projects"
import { services, type Service } from "@/data/services"
import { getSiteUrl, site } from "@/lib/site"

function businessId() {
  return `${getSiteUrl()}/#business`
}

function websiteId() {
  return `${getSiteUrl()}/#website`
}

function city(name: string) {
  return {
    "@type": "City",
    name,
    containedInPlace: {
      "@type": "AdministrativeArea",
      name: "Alberta",
      addressCountry: "CA",
    },
  }
}

export function siteGraph() {
  const url = getSiteUrl()

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["GeneralContractor", "HomeAndConstructionBusiness"],
        "@id": businessId(),
        name: site.legalName,
        legalName: site.legalName,
        slogan: site.tagline,
        description: site.description,
        url,
        email: site.email.display,
        telephone: site.phone.e164,
        image: `${url}/opengraph-image`,
        currenciesAccepted: "CAD",
        paymentAccepted: "Cash, Cheque, Credit Card",
        address: {
          "@type": "PostalAddress",
          streetAddress: site.address.street,
          addressLocality: site.address.locality,
          addressRegion: site.address.region,
          postalCode: site.address.postalCode,
          addressCountry: site.address.country,
        },
        areaServed: [
          ...serviceAreas.map((area) => city(area.name)),
          {
            "@type": "AdministrativeArea",
            name: "Alberta",
          },
        ],
        contactPoint: {
          "@type": "ContactPoint",
          email: site.email.display,
          telephone: site.phone.e164,
          contactType: "customer service",
          areaServed: "CA-AB",
          availableLanguage: ["English"],
        },
        knowsAbout: services.flatMap((service) => [
          service.name,
          ...service.highlights,
        ]),
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
            opens: "08:00",
            closes: "20:00",
          },
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Exterior and renovation services",
          itemListElement: services.map((service) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              "@id": `${url}${service.href}#service`,
              name: service.name,
              description: service.metaDescription,
              url: `${url}${service.href}`,
            },
          })),
        },
      },
      {
        "@type": "WebSite",
        "@id": websiteId(),
        url,
        name: site.name,
        description: site.description,
        inLanguage: "en-CA",
        publisher: { "@id": businessId() },
      },
    ],
  }
}

export function serviceSchema(service: Service) {
  const url = `${getSiteUrl()}${service.href}`

  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${url}#service`,
    name: service.name,
    serviceType: service.name,
    description: service.metaDescription,
    inLanguage: "en-CA",
    url,
    provider: { "@id": businessId() },
    areaServed: serviceAreas.map((area) => city(area.name)),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: service.name,
      itemListElement: service.groups.flatMap((group) =>
        group.offerings.map((offering) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: offering.name,
            description: offering.summary,
          },
        })),
      ),
    },
  }
}

export function faqSchema(items: readonly { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  }
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  const url = getSiteUrl()
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.path === "/" ? url : `${url}${item.path}`,
    })),
  }
}

export function serviceListSchema() {
  const url = getSiteUrl()
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Edmonton exterior and renovation services",
    itemListElement: services.map((service, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: service.name,
      url: `${url}${service.href}`,
    })),
  }
}

export function projectListSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Edmonton and Capital Region project scopes",
    itemListElement: projects.map((project, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: project.title,
      description: `${project.location}. ${project.summary}`,
      url: `${getSiteUrl()}/services/${project.service}`,
    })),
  }
}

export function localServiceSchema(page: LocalServicePage) {
  const url = `${getSiteUrl()}${page.path}`
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${url}#service`,
    name: page.h1,
    serviceType: page.service.name,
    description: page.metaDescription,
    inLanguage: "en-CA",
    url,
    provider: { "@id": businessId() },
    areaServed: city(page.area.name),
    isRelatedTo: { "@id": `${getSiteUrl()}${page.service.href}#service` },
  }
}

export function guideSchema(guide: Guide) {
  const url = `${getSiteUrl()}${guide.href}`
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: guide.title,
    description: guide.description,
    datePublished: guide.updated,
    dateModified: guide.updated,
    inLanguage: "en-CA",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
    },
    author: {
      "@type": "Organization",
      name: site.legalName,
      url: getSiteUrl(),
    },
    publisher: { "@id": businessId() },
  }
}

export function areaPageSchema(area: ServiceArea) {
  const url = `${getSiteUrl()}${area.href}`
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: area.metaTitle,
    description: area.metaDescription,
    inLanguage: "en-CA",
    isPartOf: { "@id": websiteId() },
    about: city(area.name),
    mainEntity: { "@id": businessId() },
  }
}
