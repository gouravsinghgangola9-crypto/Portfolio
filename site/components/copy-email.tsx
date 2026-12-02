'use client';

import { useState } from 'react';

export function CopyEmail({ email }: { email: string }) {
  const [status, setStatus] = useState('');
  async function copy() {
    try { await navigator.clipboard.writeText(email); setStatus('Email copied'); }
    catch { setStatus('Copy unavailable. Use the email link instead.'); }
  }
  return <div className="copy-email"><button className="text-link" onClick={copy}>Copy email <span aria-hidden="true">⧉</span></button><span className="copy-status" role="status">{status}</span></div>;
}
