/** @type {import('next').NextConfig} */
const nextConfig = {
  // `next dev` would otherwise write Next.js instructions for AI agents into an untracked
  // AGENTS.md at the repo root on every start.
  agentRules: false,
  experimental: {
    agentUpgrade: false,
  },
};

module.exports = nextConfig;
