/**
 * Created by WebStorm.
 * User: Zishan
 * Date: 07 Sep 2025
 * Time: 10:51 AM
 * Email: zishan.softdev@gmail.com
 */


import ApiCall from "./ApiCall.js";

export const ApiProviders = {
    gemini: async (input, opts) => {
        const res = await ApiCall.geminiRequest(input, opts);
        return res.data?.candidates?.[0]?.content?.parts?.[0]?.text;
    },

    rag: async (input, opts) => {
        const res = await ApiCall.ragChatRequest(input, opts);
        return res.data?.answer;
    },

    chatgpt: async (input, opts) => {
        const res = await ApiCall.chatGptRequest(input, opts);
        return res.data?.choices?.[0]?.message?.content;
    },

    deepseek: async (input, opts) => {
        const res = await ApiCall.deepSeekRequest(input, opts);
        return res.data?.choices?.[0]?.message?.content;
    },

    llama: async (input, opts) => {
        const res = await ApiCall.llamaRequest(input, opts);
        return res.data?.choices?.[0]?.message?.content;
    }

};
