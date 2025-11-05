// next.config.js (in ecommerce-site/)
const path = require('path');

const nextConfig = {
  turbopack: {
    root: path.resolve(__dirname), // Points to ecommerce-site/ as root (adjust if needed)
    // Alternative: If running from parent and app is subdir
    // root: path.join(process.cwd(), 'ecommerce-site'),
  },
};

module.exports = nextConfig;