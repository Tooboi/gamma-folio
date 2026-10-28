/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ["res.cloudinary.com"],
    remotePatterns: [
      { hostname: "images.unsplash.com" },
      { hostname: "drive.google.com" },
      { hostname: "cdnb.artstation.com" },
      { hostname: "lh3.googleusercontent.com" },
      { hostname: "res.cloudinary.com" },
    ],
  },
  // Toob Studio lives as a static app in /public/toob-studio
  async rewrites() {
    return [{ source: "/toob-studio", destination: "/toob-studio/index.html" }];
  },
  // experimental: {
  //   serverActions: true,
  // },
};

module.exports = nextConfig;
