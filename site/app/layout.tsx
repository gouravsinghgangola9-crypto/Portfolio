import type { Metadata } from 'next';
import localFont from 'next/font/local';
import { Suspense } from 'react';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { profile } from '@/content/profile';
import './globals.css';

const gelasio = localFont({ src: [{ path:'../node_modules/@fontsource/gelasio/files/gelasio-latin-400-normal.woff2', weight:'400', style:'normal' }, { path:'../node_modules/@fontsource/gelasio/files/gelasio-latin-400-italic.woff2', weight:'400', style:'italic' }], variable:'--font-gelasio', display:'swap' });
const noto = localFont({ src: [{ path:'../node_modules/@fontsource/noto-sans/files/noto-sans-latin-400-normal.woff2', weight:'400', style:'normal' }, { path:'../node_modules/@fontsource/noto-sans/files/noto-sans-latin-500-normal.woff2', weight:'500', style:'normal' }], variable:'--font-noto', display:'swap' });
const mono = localFont({ src:'../node_modules/@fontsource/jetbrains-mono/files/jetbrains-mono-latin-400-normal.woff2', variable:'--font-jetbrains', display:'swap', preload:false });

const description = 'Gourav Singh Gangola — backend-focused full-stack developer. Node.js, NestJS, React, and AWS. Case studies in real-time telemetry, multi-tenant systems, caching, and AI query orchestration.';

export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  title: { default: 'Gourav Singh Gangola — Full-stack Developer', template: '%s — Gourav Singh Gangola' },
  description,
  icons: { icon: '/icon.svg' },
  openGraph: { type: 'website', locale: 'en_IN', siteName: profile.name, title: `${profile.name} — Full-stack Developer`, description, images: [{ url: '/opengraph.png', width: 1200, height: 630, alt: 'Gourav Singh Gangola. Full-stack thinking. Backend depth.' }] },
  twitter: { card: 'summary_large_image', title: profile.name, description, images: ['/opengraph.png'] },
  robots: { index: true, follow: true },
};

const themeScript = `(function(){try{var s=localStorage.getItem('theme');document.documentElement.dataset.theme=s==='dark'||s==='light'?s:matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}catch(e){document.documentElement.dataset.theme=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}})()`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const person = { '@context': 'https://schema.org', '@type': 'Person', name: profile.name, jobTitle: profile.role, url: profile.siteUrl, email: `mailto:${profile.email}`, sameAs: [profile.linkedin, ...(profile.github ? [profile.github] : [])], address: { '@type': 'PostalAddress', addressLocality: 'Yamunanagar', addressRegion: 'Haryana', addressCountry: 'IN' } };
  return <html lang="en" className={`${gelasio.variable} ${noto.variable} ${mono.variable}`} suppressHydrationWarning><head><script dangerouslySetInnerHTML={{ __html: themeScript }} /><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, '\\u003c') }} /></head><body><a href="#main-content" className="skip-link">Skip to content</a><Suspense fallback={null}><Header /></Suspense><Suspense fallback={null}>{children}</Suspense><Footer /></body></html>;
}
