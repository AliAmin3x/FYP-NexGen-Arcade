/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "**" },
    ],
  },
  // Old routes kept working after the URL cleanup.
  async redirects() {
    return [
      { source: "/homepage", destination: "/", permanent: true },
      { source: "/freegames", destination: "/games?free=1", permanent: true },
      { source: "/featuredGames", destination: "/games?type=featured", permanent: true },
      { source: "/favorite", destination: "/wishlist", permanent: true },
      { source: "/developer/signup", destination: "/signup?type=developer", permanent: true },
      { source: "/developer/login", destination: "/login", permanent: true },
      { source: "/developer", destination: "/signup?type=developer", permanent: true },
      { source: "/admin/game-approvals", destination: "/admin", permanent: true },
      { source: "/success", destination: "/checkout/success", permanent: true },
      { source: "/cancel", destination: "/cart", permanent: true },
    ];
  },
};

export default nextConfig;
