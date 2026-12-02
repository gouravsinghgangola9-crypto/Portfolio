'use client';

import { useEffect, useRef, useState } from 'react';
import { Arrow, ThemeIcon } from './icons';

export function Header() {
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState('light');
  const menuButton = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    setTheme(document.documentElement.dataset.theme || 'light');
    const query = window.matchMedia('(prefers-color-scheme: dark)');
    const update = () => {
      let stored = null;
      try { stored = localStorage.getItem('theme'); } catch { /* System preference still works. */ }
      if (stored !== 'light' && stored !== 'dark') {
        const next = query.matches ? 'dark' : 'light';
        document.documentElement.dataset.theme = next;
        setTheme(next);
      }
    };
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);
  function toggleTheme() {
    const next = theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    setTheme(next);
    try { localStorage.setItem('theme', next); } catch { /* Theme works without storage. */ }
  }
  return <header className="site-header shell" onKeyDown={event => {
    if (event.key === 'Escape' && open) { setOpen(false); menuButton.current?.focus(); }
  }}>
    <a href="/" className="identity" aria-label="Gourav Singh Gangola, home">
      <span>Gourav Singh Gangola</span><span className="eyebrow identity-role">Full-stack developer</span>
    </a>
    <div className="header-actions">
      <button ref={menuButton} className="menu-toggle" aria-expanded={open} aria-controls="primary-navigation" onClick={() => setOpen(!open)}>{open ? 'Close' : 'Menu'}<span aria-hidden="true">{open ? '−' : '+'}</span></button>
      <nav id="primary-navigation" className={`navigation ${open ? 'is-open' : ''}`} aria-label="Main navigation">
        <a href="/#work" onClick={() => setOpen(false)}>Work</a>
        <a href="/#about" onClick={() => setOpen(false)}>About</a>
        <a href="/#contact" onClick={() => setOpen(false)}>Contact</a>
        <a href="/resume.pdf" target="_blank" rel="noreferrer" onClick={() => setOpen(false)}>Resume <Arrow diagonal /></a>
      </nav>
      <button className="theme-toggle" aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`} onClick={toggleTheme}><ThemeIcon /></button>
    </div>
  </header>;
}
