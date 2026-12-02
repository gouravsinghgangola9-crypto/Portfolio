import { profile } from '@/content/profile';
import { Arrow } from './icons';

export function Footer() {
  return <footer className="site-footer shell"><p>Built with care, down to the details.</p><div><a href={`mailto:${profile.email}`}>Email <Arrow diagonal /></a><a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn <Arrow diagonal /></a><a href={profile.resume} target="_blank" rel="noreferrer">Resume <Arrow diagonal /></a></div><span className="eyebrow">GSG / 2026</span></footer>;
}
