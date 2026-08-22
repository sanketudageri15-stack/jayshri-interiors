import { useLocation } from 'react-router-dom'
import SEO from './SEO'
import {
  pageSeo,
  siteUrl,
  localBusinessSchema,
  organizationSchema,
  websiteSchema,
  homeFaqSchema,
  createWebPageSchema,
  createBreadcrumbSchema,
} from '../data/seoData'

export default function RouteSEO() {
  const location = useLocation()
  const pathname = location.pathname

  if (pathname.startsWith('/admin')) {
    return (
      <SEO
        title="Admin Login | Jayshri Interiors"
        description="Private admin area for Jayshri Interiors."
        keywords="Jayshri Interiors admin"
        canonical={`${siteUrl}${pathname}`}
        noIndex
      />
    )
  }

  const seo =
    pageSeo[pathname] || {
      title: 'Jayshri Interiors | Interior Designers in Mumbai & Navi Mumbai',
      description:
        'Jayshri Interiors provides premium residential interior design, modular kitchen design, living room interiors, bedroom interiors and turnkey home interiors in Mumbai and Navi Mumbai.',
      keywords:
        'interior designer in Mumbai, interior designer in Navi Mumbai, home interior designer Mumbai, modular kitchen designer Mumbai, turnkey interiors Navi Mumbai',
      canonical: `${siteUrl}${pathname}`,
    }

  const schema = [
    localBusinessSchema,
    organizationSchema,
    websiteSchema,
    createWebPageSchema(pathname, seo),
    createBreadcrumbSchema(pathname, seo),
  ]

  if (pathname === '/') {
    schema.push(homeFaqSchema)
  }

  return (
    <SEO
      title={seo.title}
      description={seo.description}
      keywords={seo.keywords}
      canonical={seo.canonical}
      schema={schema}
    />
  )
}