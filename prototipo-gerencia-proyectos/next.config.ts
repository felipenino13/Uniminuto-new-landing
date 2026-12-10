import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/v02",
        destination: "/maestria-en-gerencia-de-proyectos",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
