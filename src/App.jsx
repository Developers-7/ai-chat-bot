import React from 'react';
import ChatBot from "@/pages/chat-bot/ChatBot.jsx";
import {Toaster} from "sonner";

const App = () => {
    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100">
            <div className="relative">
                <ChatBot/>
            </div>
            <Toaster position="top-right"/>
        </div>
    );
};

export default App;