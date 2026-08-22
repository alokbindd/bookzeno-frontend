/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: false,
  },

  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "bookzeno-backend-vueb.onrender.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "bookzeno-s3.s3.amazonaws.com",
        pathname: "/**",
      },
    ],
  },
}

export default nextConfig