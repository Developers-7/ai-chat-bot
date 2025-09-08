// import React from "react";
// import { createRoot } from "react-dom/client";
// import ChatBot from "./pages/chat-bot/ChatBot.jsx";
//
// window.renderChatBot = function (target) {
//   const container = typeof target === "string" ? document.querySelector(target) : target;
//   if (!container) throw new Error("Target element not found");
//   const root = createRoot(container);
//   root.render(<ChatBot/>);
// };




// import React from "react";
// import { createRoot } from "react-dom/client";
// import ChatBot from "./pages/chat-bot/ChatBot.jsx";
//
// window.renderChatBot = function (target, options = {}) {
//     const container =
//         typeof target === "string" ? document.querySelector(target) : target;
//     if (!container) throw new Error("Target element not found");
//
//     //const { provider, apiKey, baseUrl } = options;
//
//     const root = createRoot(container);
//     root.render(
//         <ChatBot
//             // provider={provider}
//             // baseUrl={baseUrl}
//             // {...(apiKey ? { apiKey } : {})}
//             {...options}
//         />
//     );
// };


import React from "react";
import { createRoot } from "react-dom/client";
import ChatBot from "./pages/chat-bot/ChatBot.jsx";
import "./index.css";

// Expose renderChatBot globally
window.renderChatBot = function (target, options = {}) {
    const container =
        typeof target === "string" ? document.querySelector(target) : target;

    if (!container) throw new Error("Target element not found");

    const root = createRoot(container);
    root.render(<ChatBot {...options} />);
};

// Auto-boot when loaded via a single script tag
(function autoBoot() {
    try {
        const script = document.currentScript || Array.from(document.scripts).find(s => (s.src || "").includes("chatbot-embed"));
        if (!script) return;

        const dataset = script.dataset || {};
        const provider = dataset.provider;
        const apiKey = dataset.apiKey;
        const baseUrl = dataset.baseUrl;
        const mountSelector = dataset.mount; // optional external mount point

        // If no provider given, don't auto-mount; allow manual init
        if (!provider && !mountSelector) return;

        const mount = mountSelector ? document.querySelector(mountSelector) : null;
        const container = mount || (() => {
            const el = document.createElement("div");
            el.id = dataset.containerId || "ai-chatbot-widget";
            document.body.appendChild(el);
            return el;
        })();

        window.renderChatBot(container, {
            ...(provider ? { provider } : {}),
            ...(apiKey ? { apiKey } : {}),
            ...(baseUrl ? { baseUrl } : {}),
        });
    } catch (e) {
        // Fail silently to avoid breaking host pages
        console.error("ChatBot autoBoot error:", e);
    }
})();
