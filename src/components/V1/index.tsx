import React from 'react';

/**
 * Inline roadmap badge.
 *
 * Marks a feature that is planned but not yet available, replacing the
 * literal "(v1.0)" notes in the source draft with a consistent, greppable
 * chip. Registered globally in src/theme/MDXComponents.tsx, so any .md/.mdx
 * page can write <V1/> with no import.
 *
 *   <V1/>              → v1.0   (default)
 *   <V1 label="v1.5"/> → v1.5
 *   <V1 label="pro"/>  → pro
 */
export default function V1({label = 'v1.0'}: {label?: string}): JSX.Element {
  return (
    <span
      className="badge badge--secondary"
      style={{
        marginLeft: '0.4em',
        verticalAlign: 'middle',
        fontWeight: 600,
        letterSpacing: '0.02em',
        textTransform: 'none',
      }}
      title="Roadmap — not yet available"
    >
      {label}
    </span>
  );
}
