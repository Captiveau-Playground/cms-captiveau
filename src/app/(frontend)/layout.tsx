import './globals.css'
import type { Metadata, Viewport } from 'next'
import { getSiteSettings, getServices } from '@/lib/cms'
import { getCmsMainMenu, normalizeMediaUrl, type CmsNavItem } from '@/lib/cms-data'
import Navbar from '@/components/frontend/navbar'
import SmoothScroll from '@/components/frontend/smooth-scroll'
import { FooterPromptHandoffSection, type FooterSectionProps } from '@/components/blocks/footer'
import Banner from '@/components/frontend/banner'
import Integrations from '@/components/frontend/integrations'
import { getSiteUrl } from '@/lib/seo'
import { JsonLd } from '@/components/frontend/jsonld'

// ISR: pages are rendered at build with static fallbacks (no DB at build)
// and served from the edge cache, revalidated every 60s with real CMS
// content. Gives fast, shared edge caching. Preview/draft bypass via draftMode.
export const revalidate = 60

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#ff6600',
}

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings()
  const siteUrl = await getSiteUrl()
  const title = `${settings?.companyName || 'Captiveau'} — Creative Tech Studio`
  const description =
    settings?.description ||
    'Software house Indonesia spesialis digital product design & development.'

  // Favicon dari CMS (Site Settings → favicon). URL media dinormalisasi dulu
  // supaya tidak bocor origin dev, lalu dipakai sebagai <link rel="icon">.
  // Kalau belum diatur di CMS, fallback ke /icon.png (public/icon.png).
  const faviconDoc =
    settings?.favicon && typeof settings.favicon === 'object'
      ? (settings.favicon as { url?: string | null; mimeType?: string | null })
      : undefined
  const faviconUrl = normalizeMediaUrl(faviconDoc?.url)
  const faviconType = faviconDoc?.mimeType || 'image/x-icon'

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: title,
      template: `%s | ${settings?.companyName || 'Captiveau'}`,
    },
    description,
    icons: {
      icon: faviconUrl
        ? [{ url: faviconUrl, type: faviconType }]
        : [{ url: '/icon.png', type: 'image/png' }],
      shortcut: faviconUrl || '/icon.png',
      ...(faviconUrl && faviconType.includes('png')
        ? { apple: faviconUrl }
        : { apple: '/icon.png' }),
    },
    alternates: { canonical: '/' },
    verification:
      settings?.analytics?.gscVerification
        ? { google: settings.analytics.gscVerification }
        : undefined,
    keywords: [
      'jasa pembuatan website',
      'software house indonesia',
      'software house jakarta',
      'jasa pembuatan aplikasi',
      'jasa pembuatan company profile',
      'jasa pembuatan landing page',
      'web development indonesia',
      'jasa buat website',
      'digital agency indonesia',
      'ui ux design indonesia',
      'pembuatan e-commerce',
      'pengembangan aplikasi mobile',
    ],
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
    },
    openGraph: {
      type: 'website',
      locale: 'id_ID',
      url: siteUrl,
      siteName: settings?.companyName || 'Captiveau',
      title,
      description,
      images: [{ url: `${siteUrl}/og-default.jpg`, width: 1200, height: 630, alt: 'Captiveau' }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [`${siteUrl}/og-default.jpg`],
    },
  }
}

export default async function FrontendLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const [settings, , services, navData] = await Promise.all([
    getSiteSettings(),
    Promise.resolve(null),
    getServices().catch(() => []),
    getCmsMainMenu(),
  ])

  // Contact info from settings
  const email =
    settings?.contacts?.find((c) => c.type === 'email')?.value ??
    'hello@captiveau.id'
  const phone =
    settings?.contacts?.find(
      (c) => c.type === 'whatsapp' || c.type === 'phone'
    )?.value ?? undefined
  const address =
    settings?.address &&
    [settings.address.street, settings.address.city, settings.address.region]
      .filter(Boolean)
      .join(', ')

  const footerWa = (settings?.whatsappNumbers || [])
    .filter((w) => w.number)
    .map((w) => ({
      label: w.label || 'WhatsApp',
      number: String(w.number).replace(/\D/g, ''),
      isPrimary: !!w.isPrimary,
    }))

  const footerProps: FooterSectionProps = {
    companyName: settings?.companyName || undefined,
    email,
    phone,
    address,
    socialLinks: settings?.socialLinks || [],
    navData,
    services: services.map((s) => ({ title: s.title, slug: s.slug, category: s.category })),
    whatsappNumbers: footerWa.length > 0 ? footerWa : undefined,
    quote: settings?.footer?.quote || undefined,
    statusLabel: settings?.footer?.statusLabel || undefined,
  }
  const footerPropsWithCal = { ...footerProps, cal: settings?.cal }

  const siteUrl = await getSiteUrl()

  const orgSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${siteUrl}/#organization`,
    name: settings?.companyName || 'Captiveau',
    alternateName: 'Captiveau — Creative Tech Studio',
    description: settings?.description || undefined,
    url: siteUrl,
    logo: {
      '@type': 'ImageObject',
      '@id': `${siteUrl}/#logo`,
      url: `${siteUrl}/logo.webp`,
      contentUrl: `${siteUrl}/logo.webp`,
      caption: settings?.companyName || 'Captiveau',
    },
    image: `${siteUrl}/og-default.jpg`,
    email: email || undefined,
    telephone: phone || undefined,
    address:
      settings?.address && settings.address.city
        ? {
            '@type': 'PostalAddress',
            streetAddress: settings.address.street || undefined,
            addressLocality: settings.address.city || undefined,
            addressRegion: settings.address.region || undefined,
            postalCode: settings.address.postalCode || undefined,
            addressCountry: settings.address.country || 'ID',
          }
        : undefined,
    areaServed: { '@type': 'Country', name: 'Indonesia' },
    // Entity signals for AI answer engines (GEO): what this brand is
    // authoritative about, phrased as topics rather than keywords.
    knowsAbout: [
      'Pembuatan website company profile',
      'Aplikasi web dan mobile',
      'E-commerce',
      'UI/UX design',
      'Managed hosting dan maintenance website',
      'Google Workspace dan Microsoft 365 untuk bisnis',
      'Next.js, React, dan TypeScript',
    ],
    contactPoint: email
      ? {
          '@type': 'ContactPoint',
          contactType: 'customer service',
          email: email || undefined,
          telephone: phone || undefined,
          availableLanguage: ['Indonesian', 'English'],
        }
      : undefined,
    sameAs: (settings?.socialLinks || []).map((s) => s.url).filter(Boolean),
  }

  const websiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${siteUrl}/#website`,
    name: settings?.companyName || 'Captiveau',
    url: siteUrl,
    inLanguage: 'id-ID',
    publisher: { '@id': `${siteUrl}/#organization` },
    potentialAction: {
      '@type': 'SearchAction',
      target: `${siteUrl}/search?q={search_term_string}`,
      'query-input': 'required name=search_term_string',
    },
  }

  return (
    <html lang="id">
      <head>
        <link rel="preload" href="/fonts/Satoshi-Variable.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      </head>
      <body>
        <SmoothScroll />
        <JsonLd data={orgSchema} />
        <JsonLd data={websiteSchema} />
        <Integrations analytics={settings?.analytics} cal={settings?.cal} />
        <div className="min-h-screen flex flex-col">
          {/* Banner + navbar as one sticky unit — banner sits ABOVE the nav,
              never overlapping it (navbar is in-flow, not fixed). */}
          <div className="sticky top-0 z-50">
            <Banner banner={settings?.banner} />
            <Navbar navData={navData} serviceItems={services} />
          </div>
          <main className="flex-1">{children}</main>
          <FooterPromptHandoffSection {...footerPropsWithCal} />
        </div>
      </body>
    </html>
  )
}
