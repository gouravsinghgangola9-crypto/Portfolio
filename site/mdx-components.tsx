import type { MDXComponents } from 'mdx/types';
import { FlowDiagram } from '@/components/diagram';

function ProjectPlaceholder() {
  return <aside className="project-placeholder"><span className="eyebrow">Project materials / TODO</span><p>The implementation deserves a real demonstration.</p><ul><li>Repository URL</li><li>Live demo URL</li><li>Actual project screenshots</li><li>Confirmed stack and message flow</li></ul><span className="muted">These will be added when the real materials are available.</span></aside>;
}

export function useMDXComponents(): MDXComponents {
  return { FlowDiagram, ProjectPlaceholder };
}
