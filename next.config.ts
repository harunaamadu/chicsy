import type { NextConfig } from "next";
import * as os from "os";

function getLocalIPs() {
  const interfaces = os.networkInterfaces();
  const ips = ["localhost"];
  for (const iface of Object.values(interfaces)) {
    for (const config of (iface || []) as os.NetworkInterfaceInfo[]) {
      if (config.family === "IPv4" && !config.internal) {
        ips.push(config.address);
      }
    }
  }
  return ips;
}

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  reactCompiler: true,
  allowedDevOrigins: getLocalIPs(),
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
        pathname: "/dqylma6u3/**",
      },
    ],
  },
};

export default nextConfig;
