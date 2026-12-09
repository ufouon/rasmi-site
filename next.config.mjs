
/** @type {import('next').NextConfig} */

const basePath =
  process.env.GITHUB_PAGES_PROJECT === "true"
    ? "/rasmi-site"
    : "";

const nextConfig = {
  basePath,
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
  reactStrictMode: true,
  poweredByHeader: false,
  output: "export",
  images: {
    unoptimized: true,
  },
  trailingSlash: true,
};

export default nextConfig;
