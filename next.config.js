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
  // standalone apps that live as static files in /public (Toob Studio, Whisker Walk)
  async rewrites() {
    return [
      { source: "/toob-studio", destination: "/toob-studio/index.html" },
      { source: "/whisker-walk", destination: "/whisker-walk/index.html" },
    ];
  },
  // experimental: {
  //   serverActions: true,
  // },
};

module.exports = nextConfig;
