/**
 * Created by WebStorm.
 * User: Zishan
 * Date: 02 Sep 2025
 * Time: 12:18 PM
 * Email: zishan.softdev@gmail.com
 */

// import PrivateApi from "../rest-handlers/PrivateApi.js";
// import {GEMINI_AI_URL} from "./ApiURL.js";
//
// export default class ApiCall {
//
//     static resumeEditor = (data) => {
//         return PrivateApi.post(GEMINI_AI_URL, data);
//     };
//
// }


import PrivateApi from "../rest-handlers/PrivateApi.js";

const getGeminiUrl = (baseUrl, apiKey) =>
    `${baseUrl}/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`;

export default class ApiCall {
    // GEMINI
    static geminiRequest = (input, { apiKey, baseUrl }) => {
        return PrivateApi.post(getGeminiUrl(baseUrl, apiKey), {
            contents: [{ parts: [{ text: input }] }],
        });
    };

    // RAG
    static ragChatRequest = (input, { baseUrl }) => {
        return PrivateApi.post(`${baseUrl}/query`, { question: input });
    };

    // ChatGPT
    static chatGptRequest = (input, { apiKey, baseUrl }) => {
        return PrivateApi.post(
            `${baseUrl}/chat/completions`,
            {
                model: "openai/gpt-oss-20b:free",
                messages: [{ role: "user", content: input }],
            },
            {
                headers: { Authorization: `Bearer ${apiKey}` },
            }
        );
    };


    // DeepSeek
    static deepSeekRequest = (input, { apiKey, baseUrl }) => {
        return PrivateApi.post(
            `${baseUrl}/chat/completions`,
            {
                model: "deepseek/deepseek-chat-v3-0324", // ✅ or "deepseek-coder" depending on your need
                messages: [{ role: "user", content: input }],
            },
            {
                headers: { Authorization: `Bearer ${apiKey}` },
            }
        );
    };



    // LLaMA
    static llamaRequest = (input, { apiKey, baseUrl }) => {
        return PrivateApi.post(
            `${baseUrl}/chat/completions`,
            {
                model: "meta-llama/llama-4-maverick:free",
                messages: [{ role: "user", content: input }],
            },
            {
                headers: { Authorization: `Bearer ${apiKey}` },
            }
        );
    };
}
