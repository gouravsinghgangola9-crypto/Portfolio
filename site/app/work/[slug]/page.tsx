import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { profile, studies } from '@/content/profile';
import { studyBodies } from '@/lib/studies';
import { Arrow } from '@/components/icons';

export const dynamicParams = false;
export function generateStaticParams() { return studies.map(({ slug }) => ({ slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const study = studies.find(study => study.slug === slug);
  if (!study) return {};
  return { title: study.title, description: study.summary, alternates: { canonical: `/work/${slug}/` }, openGraph: { title: study.title, description: study.summary, url: `/work/${slug}/`, images: [{ url: '/opengraph.png', width: 1200, height: 630, alt: profile.name }] } };
}

export default async function CaseStudy({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const index = studies.findIndex(study => study.slug === slug);
  const study = studies[index];
  if (!study || !(slug in studyBodies)) notFound();
  const Body = studyBodies[slug as keyof typeof studyBodies];
  const next = studies[(index + 1) % studies.length];
  return <main id="main-content" className="case-page shell"><a className="back-link eyebrow" href="/#work"><span aria-hidden="true">←</span> All work</a><header className="case-header"><div><p className="eyebrow accent">{study.number} / {study.category}</p><h1>{study.title}</h1><p className="case-summary">{study.summary}</p></div><dl className="case-meta"><div><dt className="eyebrow">My role</dt><dd>{study.role}</dd></div><div><dt className="eyebrow">Stack</dt><dd>{study.stack.join(' · ')}</dd></div></dl></header><p className="case-notice">{study.personal ? 'Personal project. Missing materials are explicitly marked TODO.' : profile.confidentiality}</p><article className="prose case-body"><Body /></article><nav className="next-study" aria-label="Next case study"><span className="eyebrow">Next / {next.category}</span><a href={`/work/${next.slug}/`}>{next.title}<Arrow diagonal /></a></nav></main>;
}
