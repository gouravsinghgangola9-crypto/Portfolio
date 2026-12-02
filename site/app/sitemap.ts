import type { MetadataRoute } from 'next';
import { profile, studies } from '@/content/profile';
export const dynamic = 'force-static';
export default function sitemap(): MetadataRoute.Sitemap { return [{ url: `${profile.siteUrl}/`, changeFrequency: 'monthly', priority: 1 }, ...studies.map(study => ({ url: `${profile.siteUrl}/work/${study.slug}/`, changeFrequency: 'monthly' as const, priority: 0.8 }))]; }
