/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // GitHub Pages serves static files only; export a fully static site.
  output: "export",
  // next/image requires a remote image optimizer in server deployments.
  // All project imagery is local, so disable optimization for static hosting.
  images: { unoptimized: true },
  // Keep URLs predictable for GitHub Pages and custom-domain hosting.
  trailingSlash: true,
};

export default nextConfig;
