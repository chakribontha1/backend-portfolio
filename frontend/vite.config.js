import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

/**
 * Vite configuration for production build.
 * 
 * In development: /api/* requests proxy to localhost:5000 (Express)
 * In production:  /api/* is routed by CloudFront → EC2/Nginx
 *                 Static assets served from S3 via CloudFront
 */
export default defineConfig({
  plugins: [react()],

  // Dev proxy — avoids CORS in development
  server: {
    port: 5173,
    proxy: {
      "/api": {
        target: "http://localhost:5001",
        changeOrigin: true,
        secure: false,
      },
    },
  },

  build: {
    outDir: "dist",
    // Chunk splitting for optimal CloudFront caching
    rollupOptions: {
      output: {
        manualChunks: {
          // Vendor chunks — long-lived CDN cache
          "vendor-react": ["react", "react-dom"],
          "vendor-three": ["three", "@react-three/fiber", "@react-three/drei"],
          "vendor-motion": ["framer-motion"],
        },
      },
    },
    // Assets are hashed — safe for immutable CloudFront caching
    assetsInlineLimit: 4096,
    sourcemap: false, // Disable in production; enable for staging
    minify: "esbuild",
  },

  // Performance: disable source maps in prod
  esbuild: {
    drop: ["console", "debugger"], // Remove logs from production bundle
  },
});
