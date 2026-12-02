import createMDX from '@next/mdx';

const withMDX = createMDX({});

export default withMDX({
  output: 'export',
  trailingSlash: true,
  pageExtensions: ['js', 'jsx', 'md', 'mdx', 'ts', 'tsx'],
  images: { unoptimized: true },
  poweredByHeader: false,
  devIndicators: false,
});
