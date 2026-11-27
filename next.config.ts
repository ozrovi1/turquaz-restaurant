import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/reservations", destination: "/reservation", permanent: true },
      { source: "/reservations/", destination: "/reservation", permanent: true },
      // Crawley High Street closed (Google: permanently closed, Nov 2026); send old links to Leisure Park
      { source: "/locations/crawley", destination: "/locations/crawley-leisure-park", permanent: true },
      { source: "/menu/crawley", destination: "/menu/crawley-leisure-park", permanent: true },
    ];
  },
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com", pathname: "/**" },
      { protocol: "https", hostname: "gunes.estetikatolye.com", pathname: "/**" },
      { protocol: "https", hostname: "turkuazaldershot.co.uk", pathname: "/**" },
      { protocol: "https", hostname: "www.turkuazcrawley.co.uk", pathname: "/**" },
      { protocol: "https", hostname: "turkuazcrawley.co.uk", pathname: "/**" },
    ],
  },
};

export default nextConfig;
