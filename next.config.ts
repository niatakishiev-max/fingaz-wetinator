import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "fingazwetinator.ru" }],
        destination: "https://fingaz-wetinator.ru/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
