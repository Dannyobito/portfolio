import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    // Case files expand out of their dossier card ("Baika no Jutsu").
    viewTransition: true,
  },
};

export default nextConfig;
