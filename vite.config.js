import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Vite puts its own <script> and <link> tags at the end of <head>.
// The class validator wants the Accumulus (lint.page) script to be the
// last thing in <head>, so this moves it back to the end after the build.
function accumulusLastInHead() {
    return {
        name: "accumulus-last-in-head",
        enforce: "post",
        transformIndexHtml: {
            order: "post",
            handler(html) {
                const tag = '<script src="https://lint.page/kit/4d0fe3.js" crossorigin="anonymous"></script>';
                return html.replace(tag, "").replace("</head>", "    " + tag + "\n</head>");
            }
        }
    };
}

// base "./" makes the built site work from any folder (Vercel or the CLT webspace).
// The output names follow the course standards: CSS in styles/default.css,
// JavaScript in scripts/, images in images/. CSS isn't minified so its comments stay.
export default defineConfig({
    plugins: [react(), accumulusLastInHead()],
    base: "./",
    build: {
        cssMinify: false,
        rollupOptions: {
            output: {
                entryFileNames: "scripts/main.js",
                chunkFileNames: "scripts/[name].js",
                assetFileNames: (asset) =>
                    (asset.names || [asset.name]).some((n) => n && n.endsWith(".css"))
                        ? "styles/default.css"
                        : "images/[name][extname]"
            }
        }
    }
});
