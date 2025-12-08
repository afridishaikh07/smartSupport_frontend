// Chat Page Component
import { useThemeStore } from "@/store/useThemeStore";
import { MessageCircle, Send } from "lucide-react";
import { useState, useEffect } from "react";
import { useChatStore } from "@/store/useChatStore";


export default function ChatPage() {
    const { darkMode, toggleTheme } = useThemeStore();
    const { messages, addMessage } = useChatStore();


    // const [messages, setMessages] = useState<
    //     { role: "user" | "assistant"; text: string }[]
    // >([]);
    const [input, setInput] = useState("");
    const [loading, setLoading] = useState(false);

    async function sendMessage() {
        if (!input || !input.trim()) return;

        const userMsg = input.trim();

        // Add user message
        addMessage({ role: "user", text: userMsg });
        setInput("");
        setLoading(true);

        const orders_db = JSON.parse(localStorage.getItem("orders_db") || "[]");

        try {
            const res = await fetch("/api/chat", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    message: userMsg,
                    memory: messages,
                    orders_db,
                }),
            });

            const data = await res.json();

            // Add assistant reply
            addMessage({ role: "assistant", text: data.reply });
        } catch (error) {
            addMessage({
                role: "assistant",
                text: "⚠️ Server error — please try again."
            });
        }

        setLoading(false);
    }

    return (
        <div className="max-w-4xl mx-auto">
            {/* Chat Container */}
            <div
                className={`rounded-3xl backdrop-blur-2xl border p-6 h-[calc(100vh-180px)] overflow-y-auto shadow-2xl transition-all duration-300 mb-4 ${darkMode
                    ? "bg-white/5 border-white/10 shadow-blue-500/10"
                    : "bg-white/40 border-white/60"
                    }`}
            >
                {messages.length === 0 && (
                    <div className="h-full flex flex-col items-center justify-center opacity-40">
                        <div className="w-20 h-20 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center mb-4 shadow-lg">
                            <MessageCircle size={50} color="white" />
                        </div>
                        <p
                            className={`text-lg ${darkMode ? "text-gray-400" : "text-gray-600"
                                }`}
                        >
                            Start a conversation...
                        </p>
                    </div>
                )}

                {messages.map((m, i) => (
                    <div
                        key={i}
                        className={`flex mb-4 ${m.role === "user" ? "justify-end" : "justify-start"
                            }`}
                    >
                        <div
                            className={`max-w-[75%] p-4 rounded-2xl text-sm leading-relaxed shadow-lg transition-all duration-300 hover:scale-[1.02] ${m.role === "user"
                                ? "bg-gradient-to-br from-blue-500 to-purple-600 text-white rounded-br-sm shadow-blue-500/30"
                                : darkMode
                                    ? "bg-white/10 backdrop-blur-xl border border-white/10 text-gray-100 rounded-bl-sm"
                                    : "bg-white/70 backdrop-blur-xl border border-white/40 text-gray-900 rounded-bl-sm"
                                }`}
                        >
                            {m.text}
                        </div>
                    </div>
                ))}

                {loading && (
                    <div className="flex items-center gap-2 px-2">
                        <div
                            className={`flex gap-1.5 p-4 rounded-2xl backdrop-blur-xl ${darkMode
                                ? "bg-white/10 border border-white/10"
                                : "bg-white/70 border border-white/40"
                                }`}
                        >
                            <span className="w-2.5 h-2.5 rounded-full bg-blue-500 animate-bounce"></span>
                            <span className="w-2.5 h-2.5 rounded-full bg-purple-500 animate-bounce delay-100"></span>
                            <span className="w-2.5 h-2.5 rounded-full bg-cyan-500 animate-bounce delay-200"></span>
                        </div>
                    </div>
                )}
            </div>

            {/* Input Section */}
            <div
                className={`flex items-center gap-3 p-3 rounded-2xl backdrop-blur-xl border ${darkMode
                    ? "bg-white/5 border-white/10"
                    : "bg-white/60 border-white/40"
                    }`}
            >
                <input
                    className={`flex-1 px-4 py-3 rounded-xl outline-none transition-all duration-300 backdrop-blur-md border ${darkMode
                        ? "bg-white/5 border-white/10 text-white placeholder-gray-500 focus:bg-white/10 focus:border-blue-500/50"
                        : "bg-white/50 border-gray-200 text-gray-900 placeholder-gray-400 focus:bg-white/70 focus:border-blue-500"
                        }`}
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Type your message..."
                    onKeyDown={(e) => e.key === "Enter" && sendMessage()}
                />

                <button
                    onClick={sendMessage}
                    disabled={!input.trim()}
                    className="p-3.5 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 disabled:from-gray-400 disabled:to-gray-500 disabled:cursor-not-allowed text-white rounded-xl shadow-lg shadow-blue-500/25 transition-all duration-300 hover:scale-105 active:scale-95"
                >
                    <Send color="#ffffff" />
                </button>
            </div>
        </div>
    );
}