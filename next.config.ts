import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Allows your local network IP to access the dev server resources (like fonts/images)
  allowedDevOrigins: ['192.168.56.1'],
};

export default nextConfig;