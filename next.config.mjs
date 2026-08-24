/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: false,
  },

  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "slxggqukzhfjduoedwht.supabase.co",
        pathname: "/storage/v1/object/public/BookZeno-Media/**",
      },
    ],
  },
}

export default nextConfig