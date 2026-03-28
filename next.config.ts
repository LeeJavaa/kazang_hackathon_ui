import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Allow hot-reload from network IP address during development
  allowedDevOrigins: ['10.255.215.246'],
};

export default nextConfig;
