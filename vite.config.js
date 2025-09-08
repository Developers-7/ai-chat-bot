// import {defineConfig} from 'vite'
// import react from '@vitejs/plugin-react-swc'
// import tailwindcss from '@tailwindcss/vite'
//
// import path from 'path'
// import { fileURLToPath } from 'url'
//
// const __dirname = path.dirname(fileURLToPath(import.meta.url));
//
// export default defineConfig({
//     plugins: [
//         react(),
//         tailwindcss()
//     ],
//     resolve: {
//         alias: {
//             "@": path.resolve(__dirname, "./src"),
//         },
//     },
//     build: {
//         rollupOptions: {
//             input: path.resolve(__dirname, 'src/embed.jsx'),
//             output: {
//                 entryFileNames: 'chatbot-embed.js',
//                 format: 'iife',
//                 name: 'ChatBotEmbed',
//                 globals: {
//                     react: 'React',
//                     'react-dom': 'ReactDOM'
//                 }
//             },
//             external: [], // Bundle everything
//         },
//         outDir: 'dist',
//         emptyOutDir: false,
//         minify: false, // Disable minification for debugging
//     },
//     define: {
//         'process.env.NODE_ENV': '"production"'
//     }
// })


import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import tailwindcss from "@tailwindcss/vite";
import cssInjectedByJsPlugin from "vite-plugin-css-injected-by-js";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
    plugins: [react(), tailwindcss(), cssInjectedByJsPlugin()],
    resolve: {
        alias: {
            "@": path.resolve(__dirname, "./src"),
        },
    },
    build: {
        rollupOptions: {
            input: path.resolve(__dirname, "src/embed.jsx"),
            output: {
                entryFileNames: "chatbot-embed.js",
                format: "iife",
                name: "ChatBotEmbed",
            },
        },
        outDir: "dist",
        emptyOutDir: true,
        minify: true,
        sourcemap: false,
    },
});
