import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: ["127.0.0.1:3000", "127.0.0.1", "192.168.1.37:3000", "192.168.1.37", "localhost:3000"],
};

export default nextConfig;
