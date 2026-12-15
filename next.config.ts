import type { NextConfig } from 'next';

const config: NextConfig = {
  // A stray lockfile in the home folder made Next walk up and pick the wrong
  // project root, which sends output file tracing looking in the wrong place
  // on Vercel. Pin it to this folder.
  outputFileTracingRoot: __dirname,
  typescript: {
    // This shop ships without a typecheck in CI, like plenty of small shops
    // do. It is also what makes the demo honest: a bad change reaches the
    // live site instead of failing the build, which is the situation
    // Fixloop exists for.
    ignoreBuildErrors: true,
  },
  eslint: { ignoreDuringBuilds: true },
};

export default config;
