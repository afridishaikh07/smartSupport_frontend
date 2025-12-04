"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";

export default function Home() {
  const [messages, setMessages] = useState<
    { role: "user" | "assistant"; text: string }[]
  >([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [orderCount, setOrderCount] = useState<number>(0);
  const [darkMode, setDarkMode] = useState(false);

  const chatEndRef = useRef<HTMLDivElement | null>(null);

  // Load mapped Excel data count
  useEffect(() => {
    const saved = localStorage.getItem("orders_db");
    if (saved) {
      setOrderCount(JSON.parse(saved).length);
    }
  }, []);

  // Auto-scroll
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  // Theme toggle
  useEffect(() => {
    if (darkMode) document.documentElement.classList.add("dark");
    else document.documentElement.classList.remove("dark");
  }, [darkMode]);

  async function sendMessage() {
    if (!input.trim()) return;

    const userMsg = input;
    const newMessages: { role: "user" | "assistant"; text: string }[] = [
      ...messages,
      { role: "user", text: userMsg },
    ];

    setMessages(newMessages);
    setInput("");
    setLoading(true);

    const orders_db = JSON.parse(localStorage.getItem("orders_db") || "[]");

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: userMsg,
          memory: newMessages,
          orders_db,
        }),
      });

      const data = await res.json();

      setMessages((prev) => [
        ...prev,
        { role: "assistant", text: data.reply },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        { role: "assistant", text: "⚠️ Server error" },
      ]);
    }

    setLoading(false);
  }

  return (
    <div
      className="min-h-screen px-4 py-8 transition-colors duration-300"
      style={{ background: "var(--bg-color)", color: "var(--text-color)" }}
    >
      {/* Header */}
      <div className="flex justify-between items-center max-w-2xl mx-auto mb-6">
        <h1 className="text-3xl font-bold">🤖 Smart Support</h1>

        {/* Theme Toggle */}
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="px-3 py-2 rounded-xl shadow bg-gray-200 dark:bg-gray-800 dark:text-gray-100 text-gray-900"
        >
          {darkMode ? "🌙 Dark" : "☀️ Light"}
        </button>
      </div>

      {/* Data Status */}
      <div className="flex justify-between items-center max-w-2xl mx-auto mb-3">
        <p className="text-sm opacity-70">
          📦 Orders Loaded: <b>{orderCount}</b>
        </p>

        <Link
          href="/mapping"
          className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg shadow text-sm"
        >
          Upload Data
        </Link>
      </div>

      {/* Chat Container */}
      <div
        className="
          max-w-2xl mx-auto border rounded-2xl 
          p-4 h-[560px] overflow-y-auto 
          shadow-xl backdrop-blur-md
          transition-all
        "
      >
        {messages.map((m, i) => (
          <div
            key={i}
            className={`flex mb-4 ${m.role === "user" ? "justify-end" : "justify-start"
              }`}
          >
            <div
              className={`
                max-w-[75%] p-3 rounded-2xl text-sm animate-fadeIn 
                ${m.role === "user"
                  ? "bg-blue-600 text-white rounded-br-none"
                  : "bg-[var(--bubble-assistant)] text-[var(--text-color)] rounded-bl-none"
                }
              `}
            >
              {m.text}
            </div>
          </div>
        ))}

        {/* Loading */}
        {loading && (
          <div className="flex items-center gap-2 opacity-50 px-2">
            <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></span>
            <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-150"></span>
            <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-300"></span>
          </div>
        )}

        <div ref={chatEndRef} />
      </div>

      {/* Input Section */}
      <div className="max-w-2xl mx-auto flex items-center gap-3 mt-4">
        <input
          className="
            border rounded-xl flex-1 px-4 py-3 
            shadow focus:ring focus:ring-blue-300 outline-none

          "
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type your question..."
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
        />

        <button
          onClick={sendMessage}
          className="
            bg-blue-600 hover:bg-blue-700 text-white 
            px-5 py-3 rounded-xl shadow
          "
        >
          Send
        </button>
      </div>
    </div>
  );
}
