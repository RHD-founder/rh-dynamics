import type { Metadata } from 'next';
import Script from 'next/script';
import { Navbar } from '@/components/ui/navbar';
import { Footer } from '@/components/ui/footer';
import { JsonLd } from '@/components/seo/json-ld';
import { GlitchListener } from '@/components/ui/glitch-listener';
import { VisitorTracker } from '@/components/telemetry/visitor-tracker';

export const metadata: Metadata = {
  metadataBase: new URL('https://rhdynamics.in'),
  title: {
    default: 'RH Dynamics | Best Software & Web Development Company in Guwahati, Assam',
    template: '%s | RH Dynamics',
  },
  description:
    'RH Dynamics is Northeast India\'s premier software company based in Guwahati, Assam. We build high-performance web applications, HSMS (Hospital Management Systems), Custom ERP software, mobile apps, and execute data-driven digital marketing across Assam, India & globally.',
  keywords: [
    // Local SEO (Guwahati, Assam, Northeast)
    'web development company in guwahati',
    'software company in guwahati',
    'website design company in assam',
    'best web developers in northeast india',
    'software development company northeast india',
    'website design guwahati',
    'it company in assam',
    'software company near downtown hospital guwahati',
    // Products & Solutions
    'hospital management system software hsms',
    'hsms software guwahati assam',
    'custom erp development company',
    'enterprise software development india',
    'custom business software solutions',
    'mobile app development guwahati',
    'react nextjs web developers india',
    'clinic management software',
    'rh core lis pathology lab software',
    'digital marketing agency guwahati assam'
  ],
  alternates: {
    canonical: 'https://rhdynamics.in',
  },
  openGraph: {
    title: 'RH Dynamics | Leading Software, Web Development & HSMS in Guwahati, Assam',
    description:
      'Premier software engineering company in Guwahati, Assam. Custom software, HSMS Hospital Software, ERP systems, and web apps built for regional leaders and global scale.',
    url: 'https://rhdynamics.in',
    siteName: 'RH Dynamics',
    images: [
      {
        url: '/opengraph-image',
        width: 1200,
        height: 630,
        alt: 'RH Dynamics - Leading Software and Web Development Company in Guwahati, Assam',
      },
    ],
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'RH Dynamics | Software & Web Development in Guwahati, Assam',
    description:
      'Transforming businesses across Northeast India & globally with custom software, HSMS hospital systems, high-speed web apps, and digital dominance.',
    images: ['/opengraph-image'],
    creator: '@rhdynamics07',
    site: '@rhdynamics07',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Script
        strategy="afterInteractive"
        src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || 'G-ZX1ZT17H70'}`}
      />
      <Script
        id="google-analytics-and-ads"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || 'G-ZX1ZT17H70'}');
            gtag('config', 'AW-11332621315');
          `,
        }}
      />
      <JsonLd />
      <Navbar />
      <main className="pt-16">{children}</main>
      <Footer />
      <GlitchListener />
      <VisitorTracker />
    </>
  );
}
