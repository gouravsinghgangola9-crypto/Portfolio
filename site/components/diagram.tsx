import { useId } from 'react';
import type { DiagramKind } from '@/content/profile';

type NodeData = { title: string; sub: string; x: number; y: number; accent?: boolean };

const flows: Record<Exclude<DiagramKind, 'telemetry'>, { label: string; description: string; nodes: [string, string][]; labels: string[] }> = {
  cache: { label: 'Cache-aside, with a version check', description: 'An org-scoped read checks Redis. A miss loads MongoDB, then stores only if the module version is still current. Writes bump the version counter.', nodes: [['Org-scoped request', 'canonical query key'], ['Redis cache', 'hit → return cached data'], ['MongoDB fallback', 'coalesce concurrent misses'], ['Version check + store', 'TTL with ±10% jitter']], labels: ['lookup', 'on miss', 'check invalidation'] },
  auth: { label: 'A refresh token has a lifecycle', description: 'A refresh request checks its Redis record. An active token is retired and replaced. Reuse of a retired token revokes the token family.', nodes: [['Refresh request', 'signed token + jti'], ['Redis record', 'active or retired?'], ['Rotation / revocation', 'branch on token state'], ['Session outcome', 'new pair or sign-in again']], labels: ['verify', 'inspect state', 'apply outcome'] },
  ai: { label: 'Language into explicit service inputs', description: 'A natural-language question is resolved into a structured filter specification. Application services apply the filters, and the UI shows module-level results.', nodes: [['Natural language', 'multilingual question'], ['Gemini orchestration', 'resolve actions + context'], ['Structured filter spec', 'application service calls'], ['Module results', 'filters applied in UI']], labels: ['interpret', 'structure', 'resolve'] },
  video: { label: 'Separate upload from processing', description: 'Uploads go to S3. BullMQ schedules FFmpeg work with retries. Processed files are stored in S3 and delivered through CloudFront.', nodes: [['S3 upload', 'original media'], ['BullMQ + FFmpeg', 'worker / 3 attempts'], ['S3 processed files', 'video + thumbnail'], ['CloudFront delivery', 'OAC / versioned keys']], labels: ['enqueue', 'process + store', 'deliver'] },
  qr: { label: 'Two QR lifecycles, one lab workflow', description: 'Single-use cylinder codes and reusable resource codes populate a test order. Lab execution and approval lead to a COA certificate.', nodes: [['Scan QR code', 'cylinder / resource'], ['Populate test order', 'identify test inputs'], ['Lab + approval', 'execute and review'], ['COA certificate', 'generated after approval']], labels: ['identify', 'execute', 'approve'] },
  synctube: { label: 'SyncTube — supplied project scope', description: 'A Node server and Chromium extension keep YouTube playback synchronized between a laptop and a phone. Detailed message flow is still to be confirmed.', nodes: [['Laptop + phone', 'YouTube playback'], ['Chromium extension', 'confirmed project component'], ['Node server', 'confirmed project component'], ['Synchronized playback', 'message flow: TODO']], labels: ['scope', 'components', 'intended behavior'] },
};

function Node({ title, sub, x, y, accent, width = 240 }: NodeData & { width?: number }) {
  return <g className={`diagram-node ${accent ? 'accent-node' : ''}`}><rect x={x} y={y} width={width} height="66" rx="2" /><text className="node-title" x={x + 15} y={y + 27}>{title}</text><text className="node-sub" x={x + 15} y={y + 48}>{sub}</text></g>;
}

export function HeroDiagram() {
  const id = useId().replaceAll(':', '');
  return <figure className="hero-diagram diagram" tabIndex={0} aria-labelledby={`${id}-title`} aria-describedby={`${id}-desc`}>
    <figcaption id={`${id}-title`} className="eyebrow">A reading, end to end<span>Equipsee / System overview</span></figcaption>
    <p id={`${id}-desc`} className="sr-only">The device simulator publishes to MQTT and separately sends a state callback through alert evaluation. Evaluated readings go to authenticated live streams and MongoDB history.</p>
    <svg className="hero-diagram-wide" viewBox="0 0 460 269" role="img" aria-label="Design-level telemetry callback flow">
      <defs><marker id={`${id}-arrow`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="m1 1 8 4-8 4" /></marker></defs>
      <g className="flow-lines" fill="none" stroke="currentColor" markerEnd={`url(#${id}-arrow)`}><path d="M182 64H263" /><path d="M349 97v45" /><path d="M349 118H107v24" /><path d="M97 97v21" className="mqtt-branch" /></g>
      <text className="edge-label" x="193" y="51">callback</text>
      <Node x={16} y={31} width={166} title="Device simulator" sub="publishes to MQTT" />
      <Node x={267} y={31} width={177} title="Alert engine" sub="rules + cooldown" accent />
      <Node x={16} y={147} width={177} title="History" sub="MongoDB" />
      <Node x={267} y={147} width={177} title="Live view" sub="Socket.IO / SSE" />
      <text className="edge-label" x="355" y="130">JWT / ORG</text>
      <g className="state-labels"><circle cx="22" cy="246" r="3" /><text x="32" y="250">NORMAL</text><circle cx="127" cy="246" r="3" /><text x="137" y="250">WARNING</text><circle cx="239" cy="246" r="3" /><text x="249" y="250">CRITICAL</text><circle cx="353" cy="246" r="3" /><text x="363" y="250">OFFLINE</text></g>
    </svg>
    <svg className="hero-diagram-mobile" viewBox="0 0 330 433" role="img" aria-label="Mobile telemetry callback flow">
      <defs><marker id={`${id}-mobile-arrow`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="m1 1 8 4-8 4" /></marker></defs>
      <g className="flow-lines" fill="none" stroke="currentColor" markerEnd={`url(#${id}-mobile-arrow)`}><path d="M165 78v42" /><path d="M165 190v42" /><path d="M315 157h11v224h-7" /></g>
      <Node x={15} y={12} width={300} title="Device simulator" sub="publishes to MQTT" />
      <Node x={15} y={124} width={300} title="Alert engine" sub="rules + cooldown" accent />
      <Node x={15} y={236} width={300} title="Live view" sub="Socket.IO / SSE · JWT + org scope" />
      <Node x={15} y={348} width={300} title="History" sub="MongoDB" />
      <text className="edge-label" x="175" y="105">state callback</text>
      <text className="edge-label" x="175" y="216">broadcast</text>
    </svg>
    <p className="diagram-caption">One reading. Live updates and historical context.</p>
  </figure>;
}

export function FlowDiagram({ kind }: { kind: DiagramKind }) {
  const id = useId().replaceAll(':', '');
  const telemetry = kind === 'telemetry';
  const config = telemetry ? null : flows[kind];
  const label = telemetry ? 'Telemetry has two paths' : config!.label;
  const description = telemetry ? 'The simulator publishes telemetry and retained status to MQTT. A separate onStateUpdate callback triggers alert evaluation, which feeds Socket.IO and SSE broadcasts and MongoDB history. The broker is not depicted as the backend ingestion source.' : config!.description;
  const nodes = telemetry ? [
    { title: 'Device simulator', sub: 'one MQTT client / device', x: 20, y: 50 },
    { title: 'Alert evaluation', sub: 'rules + health states', x: 350, y: 50, accent: true },
    { title: 'Authenticated stream', sub: 'Socket.IO / SSE', x: 680, y: 50 },
    { title: 'MQTT broker', sub: 'telemetry + retained status', x: 20, y: 228 },
    { title: 'MongoDB history', sub: 'per-reading logs', x: 350, y: 228 },
    { title: 'Browser UI', sub: 'org-scoped live view', x: 680, y: 228 },
  ] : config!.nodes.map(([title, sub], i) => ({ title, sub, x: i % 2 === 0 ? 120 : 600, y: i < 2 ? 50 : 228, accent: i === 1 }));
  return <figure className="architecture diagram" tabIndex={0} aria-labelledby={`${id}-title`} aria-describedby={`${id}-desc`}>
    <figcaption><span className="eyebrow">Architecture / {telemetry ? 'Callback flow' : 'Design-level view'}</span><span id={`${id}-title`}>{label}</span></figcaption>
    <p id={`${id}-desc`} className="sr-only">{description}</p>
    <svg className="diagram-desktop" viewBox="0 0 960 330" role="img" aria-label={label}>
      <defs><marker id={`${id}-arrow`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="m1 1 8 4-8 4" /></marker></defs>
      <g className="flow-lines" fill="none" stroke="currentColor" markerEnd={`url(#${id}-arrow)`}>
        {telemetry ? <><path d="M260 83H346" /><path d="M590 83H676" /><path d="M140 116v108" /><path d="M470 116v108" /><path d="M800 116v108" /></> : <><path d="M360 83H596" /><path d="M720 116v52H240v56" /><path d="M360 261H596" /></>}
      </g>
      {nodes.map(node => <Node key={node.title} {...node} />)}
      {telemetry ? <><text className="edge-label" x="271" y="66">state callback</text><text className="edge-label" x="607" y="66">broadcast</text><text className="edge-label" x="151" y="179">MQTT publish</text><text className="edge-label" x="482" y="179">persist</text><text className="edge-label" x="811" y="179">org scope</text></> : <><text className="edge-label" x="400" y="68">{config!.labels[0]}</text><text className="edge-label" x="390" y="158">{config!.labels[1]}</text><text className="edge-label" x="400" y="246">{config!.labels[2]}</text></>}
    </svg>
    <svg className="diagram-mobile" viewBox={`0 0 330 ${telemetry ? 674 : 444}`} role="img" aria-label={`${label}, mobile layout`}>
      <defs><marker id={`${id}-mobile-arrow`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="m1 1 8 4-8 4" /></marker></defs>
      {telemetry ? <>
        <g className="flow-lines" fill="none" stroke="currentColor" markerEnd={`url(#${id}-mobile-arrow)`}><path d="M165 82v74" /><path d="M165 226v74" /><path d="M300 193h18v288h-14" /><path d="M165 514v74" /></g>
        {[nodes[0], nodes[1], nodes[4], nodes[2], nodes[5]].map((node, i) => <Node key={node.title} {...node} x={30} y={16 + i * 144} width={270} />)}
        <text className="edge-label" x="175" y="128">state callback</text>
        <text className="edge-label" x="175" y="271">persist</text>
        <text className="edge-label" x="175" y="565">org-scoped delivery</text>
      </> : <>
        <g className="flow-lines" fill="none" stroke="currentColor" markerEnd={`url(#${id}-mobile-arrow)`}>{[0,1,2].map(i => <path key={i} d={`M165 ${82 + i * 112}v40`} />)}</g>
        {nodes.map((node,i) => <Node key={node.title} {...node} x={30} y={16 + i*112} width={270} />)}
      </>}
    </svg>
    <p className="diagram-caption">{telemetry ? 'MQTT publication and application callbacks are separate paths; this diagram summarizes the simulator implementation.' : kind === 'synctube' ? 'Conceptual scope only. The actual message flow needs confirmation.' : 'Architecture summary. Implementation details remain proprietary.'}</p>
  </figure>;
}
