/**
 * Created by WebStorm.
 * User: Zishan
 * Date: 04 Sep 2025
 * Time: 3:58 PM
 * Email: zishan.softdev@gmail.com
 */

import React, { useState, useRef, useEffect } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeRaw from "rehype-raw";
import rehypeSanitize from "rehype-sanitize";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { oneDark } from "react-syntax-highlighter/dist/esm/styles/prism";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog.jsx";
import { MessageCircle } from "lucide-react";
import {ApiProviders} from "@/services/ApiProvider.js";

const MarkdownWithSyntax = ({ content }) => (
    <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeRaw, rehypeSanitize]}
        components={{
            code({ inline, className, children, ...props }) {
                const match = /language-(\w+)/.exec(className || "");
                return !inline && match ? (
                    <SyntaxHighlighter
                        style={oneDark}
                        language={match[1]}
                        PreTag="div"
                        {...props}
                    >
                        {String(children).replace(/\n$/, "")}
                    </SyntaxHighlighter>
                ) : (
                    <code className={className} {...props}>
                        {children}
                    </code>
                );
            },
            a: ({ ...props }) => (
                <a {...props} target="_blank" rel="noopener noreferrer" className="text-blue-600 underline" />
            ),
        }}
    >
        {content}
    </ReactMarkdown>
);

const ChatBot = ({provider, apiKey, baseUrl}) => {
    const [messages, setMessages] = useState([]);
    const [input, setInput] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    const chatEndRef = useRef(null);

    // Scroll to bottom on new message
    useEffect(() => {
        if (chatEndRef.current) {
            chatEndRef.current.scrollIntoView({ behavior: "smooth" });
        }
    }, [messages]);


    // for Rag api
    // const sendMessage = async () => {
    //     if (!input.trim()) {
    //         toast.error("Please enter a message.");
    //         return;
    //     }
    //
    //     const userMessage = { role: "user", content: input.trim() };
    //     setMessages((prev) => [...prev, userMessage]);
    //     setInput("");
    //     setIsLoading(true);
    //
    //     try {
    //
    //         const res = await ApiCall.ragChatRequest({question: input.trim()});
    //
    //         const aiMessageContent =
    //             res.data?.answer || "No response from AI";
    //
    //         const aiMessage = { role: "assistant", content: aiMessageContent };
    //         setMessages((prev) => [...prev, aiMessage]);
    //     } catch (error) {
    //         toast.error("Failed to get AI response.");
    //         console.error(error);
    //     } finally {
    //         setIsLoading(false);
    //     }
    // };

    // for Gemini Api
    // const sendMessage = async () => {
    //     if (!input.trim()) {
    //         toast.error("Please enter a message.");
    //         return;
    //     }
    //
    //     // Add user message
    //     const userMessage = { role: "user", content: input.trim() };
    //     setMessages((prev) => [...prev, userMessage]);
    //     setInput("");
    //     setIsLoading(true);
    //
    //     try {
    //         // Prepare prompt — you can tweak this to enforce code block responses, etc.
    //         const prompt = input.trim();
    //
    //         const res = await ApiCall.resumeEditor({
    //             contents: [{ parts: [{ text: prompt }] }],
    //         });
    //
    //         const aiMessageContent =
    //             res.data?.candidates?.[0]?.content?.parts?.[0]?.text || "No response from AI";
    //
    //         const aiMessage = { role: "assistant", content: aiMessageContent };
    //         setMessages((prev) => [...prev, aiMessage]);
    //     } catch (error) {
    //         toast.error("Failed to get AI response.");
    //         console.error(error);
    //     } finally {
    //         setIsLoading(false);
    //     }
    // };


    // dynamic api provider selection
    const sendMessage = async () => {
        if (!input.trim()) return;

        const userMessage = { role: "user", content: input.trim() };
        setMessages((prev) => [...prev, userMessage]);
        setInput("");
        setIsLoading(true);

        try {
            const reply =
                (await ApiProviders[provider]?.(input.trim(), { apiKey, baseUrl })) ||
                "No response";
            const aiMessage = { role: "assistant", content: reply };
            setMessages((prev) => [...prev, aiMessage]);
        } catch (error) {
            console.error(error);
        } finally {
            setIsLoading(false);
        }
    };


    const handleKeyDown = (e) => {
        if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            if (!isLoading) sendMessage();
        }
    };

    return (
        <div className="relative">

            <Dialog>
                <DialogTrigger asChild>
                    <button
                        data-chat-trigger
                        aria-label="Open chat"
                        className="fixed bottom-6 right-6 z-50 rounded-full bg-cyan-600 text-white shadow-lg hover:bg-cyan-700 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:ring-offset-2 size-14 flex items-center justify-center"
                    >
                        <MessageCircle className="size-7" />
                    </button>
                </DialogTrigger>

                <DialogContent className="p-0 w-full max-w-[92vw] sm:max-w-md fixed bottom-6 right-6 left-auto top-auto translate-x-0 translate-y-0 z-[9999] shadow-xl">
                    <div className="flex flex-col bg-white rounded-lg h-[70vh] sm:h-[75vh] max-h-[calc(100vh-96px)] border border-gray-200 shadow-2xl overflow-hidden">
                        <header className="p-4 border-b font-bold text-lg text-cyan-600">
                            AI Chat Code Assistant
                        </header>

                        <main className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
                            {messages.length === 0 && (
                                <div className="text-gray-400 text-center mt-10 select-none">
                                    Start the conversation by typing your question below...
                                </div>
                            )}

                            {messages.map((msg, idx) => (
                                <div
                                    key={idx}
                                    className={`max-w-[85%] p-3 rounded-lg whitespace-pre-wrap break-words ${
                                        msg.role === "user"
                                            ? "ml-auto bg-cyan-500 text-white rounded-br-none"
                                            : "mr-auto bg-white border border-gray-300 rounded-bl-none"
                                    }`}
                                >
                                    {msg.role === "assistant" ? (
                                        <MarkdownWithSyntax content={msg.content} />
                                    ) : (
                                        <pre className="whitespace-pre-wrap">{msg.content}</pre>
                                    )}
                                </div>
                            ))}

                            <div ref={chatEndRef} />
                        </main>

                        <footer className="p-4 border-t flex space-x-2 bg-white">
                            <Textarea
                                placeholder="Type your message here..."
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                onKeyDown={handleKeyDown}
                                disabled={isLoading}
                                className="flex-1 resize-none"
                                rows={2}
                            />
                            <Button className="cursor-pointer" onClick={sendMessage} disabled={isLoading || !input.trim()} size="lg">
                                {isLoading ? "Generating ans..." : "Send"}
                            </Button>
                        </footer>
                    </div>
                </DialogContent>
            </Dialog>
        </div>
    );
};

export default ChatBot;
