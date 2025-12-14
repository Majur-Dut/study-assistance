import React, { useState, useRef, useEffect } from "react";
import { API_BASE_URL } from "../config";

const Chat = () => {
    const [messages, setMessages] = useState([]);
    const [input, setInput] = useState("");
    const [loading, setLoading] = useState(false);
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const handleSend = async (e) => {
        e.preventDefault();
        if (!input.trim() || loading) return;

        const userMessage = input.trim();
        setInput("");
        setMessages((prev) => [...prev, { role: "user", content: userMessage }]);
        setLoading(true);

        try {
            const res = await fetch(`${API_BASE_URL}/generate/`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ 
                    text: userMessage, 
                    mode: "chat" 
                }),
            });
            
            if (!res.ok) {
                const errorData = await res.json().catch(() => ({ detail: "Server error" }));
                throw new Error(errorData.detail || `Server error: ${res.status}`);
            }
            
            const data = await res.json();
            setMessages((prev) => [...prev, { role: "assistant", content: data.result || "Sorry, I couldn't generate a response." }]);
        } catch (error) {
            const errorMessage = error.message || "Could not connect to the server. Make sure the backend is running.";
            setMessages((prev) => [...prev, { role: "assistant", content: `Error: ${errorMessage}` }]);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="p-8 h-full flex flex-col">
            <h1 className="text-3xl font-bold mb-6">Chat with AI</h1>
            <div className="flex-1 bg-[#1e293b] rounded-xl p-6 overflow-y-auto mb-4">
                {messages.length === 0 ? (
                    <div className="text-center text-gray-400 mt-8">
                        <p>Start a conversation with AI. Ask questions or get explanations!</p>
                    </div>
                ) : (
                    <div className="space-y-4">
                        {messages.map((msg, idx) => (
                            <div
                                key={idx}
                                className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                            >
                                <div
                                    className={`max-w-3xl rounded-lg p-4 ${
                                        msg.role === "user"
                                            ? "bg-blue-500 text-white"
                                            : "bg-[#334155] text-gray-200"
                                    }`}
                                >
                                    <p className="whitespace-pre-wrap">{msg.content}</p>
                                </div>
                            </div>
                        ))}
                        {loading && (
                            <div className="flex justify-start">
                                <div className="bg-[#334155] rounded-lg p-4">
                                    <p className="text-gray-400">Thinking...</p>
                                </div>
                            </div>
                        )}
                        <div ref={messagesEndRef} />
                    </div>
                )}
            </div>
            <form onSubmit={handleSend} className="flex gap-2">
                <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Type your message..."
                    className="flex-1 p-4 rounded-lg bg-[#1e293b] text-white border border-[#334155] focus:outline-none focus:border-blue-500"
                    disabled={loading}
                />
                <button
                    type="submit"
                    disabled={loading || !input.trim()}
                    className="bg-blue-500 hover:bg-blue-600 disabled:bg-gray-600 disabled:cursor-not-allowed text-white px-6 py-4 rounded-lg font-medium transition"
                >
                    Send
                </button>
            </form>
        </div>
    );
};

export default Chat;

