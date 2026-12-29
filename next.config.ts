import type { NextConfig } from "next";

const SUPABASE_STORAGE_BUCKET = "vehiculos";

function getSupabaseRemotePatterns(): NonNullable<
  NextConfig["images"]
>["remotePatterns"] {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;

  if (supabaseUrl) {
    try {
      const { protocol, hostname, port } = new URL(supabaseUrl);

      if (protocol === "https:" || protocol === "http:") {
        return [
          {
            protocol: protocol === "https:" ? "https" : "http",
            hostname,
            port,
            pathname: `/storage/v1/object/public/${SUPABASE_STORAGE_BUCKET}/**`,
          },
        ];
      }
    } catch {
      // Fallback to standard Supabase Storage hostname pattern below.
    }
  }

  return [
    {
      protocol: "https",
      hostname: "*.supabase.co",
      port: "",
      pathname: `/storage/v1/object/public/${SUPABASE_STORAGE_BUCKET}/**`,
    },
  ];
}

const nextConfig: NextConfig = {
  reactCompiler: true,
  images: {
    remotePatterns: getSupabaseRemotePatterns(),
  },
};

export default nextConfig;
