/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  async redirects() {
    return ["fastapi-base-template", "django-drf-base-template"].map(
      (slug) => ({
        source: `/projects/${slug}`,
        destination: "/projects/backend-golden-paths",
        permanent: true,
      })
    );
  },
  images: {
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 60 * 60 * 24 * 7,
  },
};

export default nextConfig;
