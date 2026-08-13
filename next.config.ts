import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: [
    "localhost:3000",
    "127.0.0.1:3000",
    "127.0.0.1",
    "192.168.1.37:3000",
    "192.168.1.37",
    "10.244.139.80:3000",
    "10.244.139.80",
    "0.0.0.0:3000",
    "0.0.0.0",
  ],
};

export default nextConfig;
