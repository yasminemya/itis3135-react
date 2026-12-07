import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// base "./" makes the built site work from any folder:
// Vercel, GitHub Pages, or a folder on the CLT webspace.
export default defineConfig({
    plugins: [react()],
    base: "./"
});
