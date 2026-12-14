import react from "@vitejs/plugin-react";
import {defineConfig} from "vite";
// Vite configuration for React and Tanstack Router plugin
// why we need this plugin: it integrates Tanstack Router with Vite for better development experience
import {tanstackRouter} from "@tanstack/router-plugin/vite";
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
export default defineConfig({
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: "serve",
  },
  plugins: [
    // what we can configure for Tanstack Router plugin in Vite
    // For example, you can set the target framework and enable auto code splitting
    // You can also configure other options like route prefetching, custom loaders, etc.
    // You can also add custom options for route prefetching, loaders, etc.
    // why before react plugin? The Tanstack Router plugin should be applied before the React plugin to ensure proper integration and to allow the router to handle route-related logic before React takes over the rendering.
    tanstackRouter({
      routesDirectory: "./src/file-routes/routes",
      generatedRouteTree: "./src/routeTree.gen.ts",
      // You can add Tanstack Router specific options here if needed
      target: "react", // Example option, you can change it based on your needs
      // what does autoCodeSplitting  mean ?
      // autoCodeSplitting means that the router will automatically split the code for different routes, allowing for better performance and faster initial load times.
      // This helps in reducing the initial bundle size and improves the loading performance of the application.

      autoCodeSplitting: true,
    }),
    react(),
    tailwindcss(),
  ],
});
