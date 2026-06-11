import MDXComponents from '@theme-original/MDXComponents';
import V1 from '@site/src/components/V1';

// Make <V1/> available in every .md / .mdx page without an explicit import.
export default {
  ...MDXComponents,
  V1,
};
