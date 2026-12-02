import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // Old URLs from the first version of the site.
  async redirects() {
    return [
      { source: "/floor-projection", destination: "/solutions/floor-projection", permanent: true },
      { source: "/magixpix", destination: "/solutions/magixpix", permanent: true },
      { source: "/gallery", destination: "/our-work", permanent: true },
      { source: "/contact", destination: "/plan-your-event", permanent: true },
    ];
  },
};

export default nextConfig;
