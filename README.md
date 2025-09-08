# AI ChatBot Widget (React + Vite)

A lightweight, framework-agnostic chat widget you can drop into any site (React, Next.js, Vue, Angular, or plain HTML) using a single script tag. It supports multiple AI providers (Gemini, DeepSeek, ChatGPT via OpenRouter, LLaMA via OpenRouter, and custom RAG) and injects its own CSS automatically.

---

## Features
- Single script tag embed, no extra HTML/JS required.
- Auto-boot via data-* attributes; optional manual init API.
- Multiple providers selectable at runtime (Gemini, DeepSeek, ChatGPT, LLaMA, RAG).
- Self-contained UI with internal scroll; long content and code wrap safely.
- Ships CSS inside JS (no extra stylesheet).

---

## Tech Stack
- Runtime: React 19, Vite 7
- UI: Tailwind CSS v4, Radix UI Dialog, lucide-react
- Markdown/code: react-markdown, remark-gfm, rehype-raw + sanitize, react-syntax-highlighter (Prism, one-dark)
- HTTP: axios
- Build: vite-plugin-css-injected-by-js (injects CSS from JS for single-tag embed)

---

## Project Structure (key files)
- src/pages/chat-bot/ChatBot.jsx – widget UI and logic
- src/embed.jsx – embed entry, exposes window.renderChatBot and auto-boot
- src/components/ui/* – minimal UI primitives (Dialog, Button, Textarea)
- src/services/ApiProvider.js – provider switch (gemini, rag, chatgpt, deepseek, llama)
- src/services/ApiCall.js – API calls per provider
- vite.config.js – build config for single-file bundle (chatbot-embed.js)

---

## Local Development
1) Install
```
npm install
```

2) Dev server (for local iteration)
```
npm run dev
```

3) Build production bundle
```
npm run build
```

Output: `dist/chatbot-embed.js`

---

## Embed on Any Website (single tag)
Host `dist/chatbot-embed.js` on a public URL (CDN/static host), then add one script tag. The widget auto-creates its container and mounts at bottom-right.

Generic example (Gemini):
```
<script src="https://your-cdn.example.com/chatbot-embed.js"
        data-provider="gemini"
        data-api-key="YOUR_GEMINI_KEY"
        data-base-url="https://generativelanguage.googleapis.com"></script>
```

Other providers (pick one):
- DeepSeek (OpenRouter)
  - data-provider="deepseek"
  - data-api-key="YOUR_KEY"
  - data-base-url="https://openrouter.ai/api/v1"
- ChatGPT (OpenRouter)
  - data-provider="chatgpt"
  - data-api-key="YOUR_KEY"
  - data-base-url="https://openrouter.ai/api/v1"
- LLaMA (OpenRouter)
  - data-provider="llama"
  - data-api-key="YOUR_KEY"
  - data-base-url="https://openrouter.ai/api/v1"
- RAG (your server)
  - data-provider="rag"
  - data-base-url="https://your-rag-host"

Optional attributes:
- data-mount="#my-chatbot" – mount into an existing element instead of auto-creating
- data-container-id="ai-chatbot-widget" – id for auto-created container

---

## Framework-specific Notes

React / Vue / Angular
- Add the script near the end of `<body>` in your HTML template (e.g., `public/index.html` or equivalent).
- Example (React CRA or Vite React public index.html):
```
<body>
  <div id="root"></div>
  <script src="https://your-cdn.example.com/chatbot-embed.js"
          data-provider="gemini"
          data-api-key="YOUR_GEMINI_KEY"
          data-base-url="https://generativelanguage.googleapis.com"></script>
</body>
```

Next.js
- Use `next/script` with `strategy="afterInteractive"` in `_app.tsx` or a page:
```
import Script from "next/script";

export default function App({ Component, pageProps }) {
  return (
    <>
      <Component {...pageProps} />
      <Script
        src="https://your-cdn.example.com/chatbot-embed.js"
        strategy="afterInteractive"
        data-provider="gemini"
        data-api-key="YOUR_GEMINI_KEY"
        data-base-url="https://generativelanguage.googleapis.com"
      />
    </>
  );
}
```

---

## Manual Init (optional)
If you prefer to control mounting yourself or pass options programmatically:

Global API:
- `window.renderChatBot(target, options)`
  - target: CSS selector or HTMLElement
  - options:
    - provider: "gemini" | "rag" | "chatgpt" | "deepseek" | "llama"
    - apiKey?: string (required for providers that need it)
    - baseUrl: string (provider API base)

Example:
```
<div id="my-chatbot"></div>
<script src="https://your-cdn.example.com/chatbot-embed.js"></script>
<script>
  window.renderChatBot("#my-chatbot", {
    provider: "gemini",
    apiKey: "YOUR_GEMINI_KEY",
    baseUrl: "https://generativelanguage.googleapis.com",
  });
</script>
```

---

## Provider Notes
- Gemini: baseUrl = `https://generativelanguage.googleapis.com`, apiKey required.
- OpenRouter (DeepSeek/ChatGPT/LLaMA): baseUrl = `https://openrouter.ai/api/v1`, apiKey required (Bearer token).
- RAG: baseUrl points to your backend; widget POSTs to `${baseUrl}/query` with `{ question }`.

---

## Security and CORS
- Don’t expose real API keys in public pages; prefer routing requests via your server.
- Ensure CORS on your backend (for RAG) allows the host site.
- CSP: this bundle injects a `<style>` tag via JS. If you use a strict CSP, allow `style-src` to accept inline styles (or add a hash/nonce), or remove CSS injection (see below).

To ship CSS separately (if CSP blocks inline styles):
- Remove `vite-plugin-css-injected-by-js` from `vite.config.js` and devDependencies.
- Import the generated CSS file on the host page or package it alongside the script.

---

## UI Behavior / Troubleshooting
- The widget is fixed at bottom-right and uses internal scroll; page content won’t be overlapped by an overlay.
- Long answers and code wrap within the widget; images/tables won’t overflow.
- If another global stylesheet interferes, the widget root uses class `ai-chat-widget`; scope overrides under that class.
- If you don’t see the widget:
  - Verify the script URL is correct and accessible.
  - Open the console for any initialization errors.
  - Ensure `data-provider`, `data-api-key` (when required), and `data-base-url` are set.

---

## Build & Release Checklist
- Update code: `src/pages/chat-bot/ChatBot.jsx`, `src/services/*`, etc.
- Build: `npm run build`
- Publish `dist/chatbot-embed.js` to your CDN/static host
- Update the embed URL where it’s used

---

## License
Choose and state a license suitable for your project.
