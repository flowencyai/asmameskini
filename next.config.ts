import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/audit-gratuit",
        destination: "/contact",
        permanent: false,
      },
      {
        source: "/commencer-l-audit",
        destination: "/contact",
        permanent: false,
      },
      {
        source: "/commencer-l-audit-gratuit",
        destination: "/contact",
        permanent: false,
      },
      {
        source: "/audit",
        destination: "/contact",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
