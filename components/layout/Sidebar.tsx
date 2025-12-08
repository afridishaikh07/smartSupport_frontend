"use client";
import { useState, useEffect } from "react";

import { useThemeStore } from "@/store/useThemeStore";
import { useNavigationStore } from "@/store/useNavigationStore";
import { useOrderStore } from "@/store/useOrderStore";
import ChatPage from "@/components/chat/ChatPage";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bot, Box, MessageCircle, Moon, Sun, Upload } from "lucide-react";


export default function Sidebar() {
    const router = useRouter();

    const { darkMode, toggleTheme } = useThemeStore();
    const { orderCount } = useOrderStore();
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const pathname = usePathname();


    const navigation = [
        { id: "chat", name: "Chat", icon: MessageCircle, href: "/" },
        { id: "mapping", name: "Upload Data", icon: Upload, href: "/mapping" },
    ];

    return (
        <>
            <div
                className={`relative overflow-hidden transition-all duration-500 ${darkMode
                    ? "bg-slate-950"
                    : "bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50"
                    }`}
            >
                {/* Animated Background Orbs */}
                <div className="fixed inset-0 overflow-hidden pointer-events-none">
                    <div
                        className={`absolute top-1/4 -left-20 w-96 h-96 rounded-full blur-3xl opacity-30 ${darkMode ? "bg-blue-600" : "bg-blue-400"
                            }`}
                        style={{ animation: "float 20s ease-in-out infinite" }}
                    />
                    <div
                        className={`absolute bottom-1/4 -right-20 w-96 h-96 rounded-full blur-3xl opacity-30 ${darkMode ? "bg-purple-600" : "bg-purple-400"
                            }`}
                        style={{ animation: "float 25s ease-in-out infinite reverse" }}
                    />
                    <div
                        className={`absolute top-1/2 left-1/2 w-96 h-96 rounded-full blur-3xl opacity-20 ${darkMode ? "bg-cyan-600" : "bg-cyan-400"
                            }`}
                        style={{ animation: "float 30s ease-in-out infinite" }}
                    />
                </div>

                {/* Mobile Menu Button */}
                <button
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    className={`lg:hidden fixed top-4 left-4 z-50 p-3 rounded-xl backdrop-blur-xl border transition-all duration-300 ${darkMode
                        ? "bg-white/10 border-white/10 text-white hover:bg-white/20"
                        : "bg-white/60 border-white/40 text-gray-900 hover:bg-white/80"
                        }`}
                >
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth={2}
                        stroke="currentColor"
                        className="w-6 h-6"
                    >
                        {mobileMenuOpen ? (
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M6 18L18 6M6 6l12 12"
                            />
                        ) : (
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
                            />
                        )}
                    </svg>
                </button>

                {/* Sidebar */}
                <aside
                    className={`fixed top-0 left-0 h-screen w-72 z-40 transition-transform duration-300 ${mobileMenuOpen ? "translate-x-0" : "-translate-x-full"
                        } lg:translate-x-0`}
                >
                    <div
                        className={`h-full p-6 backdrop-blur-2xl border-r ${darkMode
                            ? "bg-white/5 border-white/10"
                            : "bg-white/60 border-white/40"
                            }`}
                    >
                        {/* Logo/Header */}
                        <div className="flex items-center gap-3 mb-8">
                            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center shadow-lg">
                                <Bot color="#ffffff" />
                            </div>
                            <div>
                                <h1
                                    className={`text-xl font-bold ${darkMode ? "text-white" : "text-gray-900"
                                        }`}
                                >
                                    Smart Support
                                </h1>
                                <p
                                    className={`text-xs ${darkMode ? "text-gray-400" : "text-gray-600"
                                        }`}
                                >
                                    AI-Powered Assistant
                                </p>
                            </div>
                        </div>

                        {/* Stats Card */}
                        <div
                            className={`p-4 rounded-xl backdrop-blur-md border mb-6 ${darkMode
                                ? "bg-white/5 border-white/10"
                                : "bg-white/50 border-white/30"
                                }`}
                        >
                            <div className="flex items-center gap-3">
                                <div
                                    className={`w-10 h-10 rounded-lg flex items-center justify-center ${darkMode ? "bg-blue-500/20" : "bg-blue-500/10"
                                        }`}
                                >
                                    <Box />
                                </div>
                                <div>
                                    <p
                                        className={`text-xs ${darkMode ? "text-gray-400" : "text-gray-600"
                                            }`}
                                    >
                                        Orders Loaded
                                    </p>
                                    <p
                                        className={`text-xl font-bold ${darkMode ? "text-white" : "text-gray-900"
                                            }`}
                                    >
                                        {orderCount}
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Navigation */}
                        <nav className="space-y-2 mb-6">
                            {navigation.map((item) => {
                                const isActive = pathname === item.href;
                                const Icon = item.icon;
                                return (
                                    <Link className="no-hover-link" href={item.href} key={item.id}>
                                        <button
                                            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 ${isActive
                                                ? "bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg shadow-blue-500/25"
                                                : "text-gray-400 hover:text-gray-900 hover:bg-white/50"
                                                }`}
                                        >
                                            <Icon size={20} />
                                            <span className="font-medium">{item.name}</span>
                                        </button>
                                    </Link>
                                );
                            })}
                        </nav>
                        {/* Theme Toggle */}
                        <div
                            className={`p-4 rounded-xl backdrop-blur-md border ${darkMode
                                ? "bg-white/5 border-white/10"
                                : "bg-white/50 border-white/30"
                                }`}
                        >
                            <p
                                className={`text-xs mb-3 ${darkMode ? "text-gray-400" : "text-gray-600"
                                    }`}
                            >
                                Theme
                            </p>
                            <button
                                onClick={() => toggleTheme()}
                                className={`w-full flex items-center justify-between px-4 py-2.5 rounded-lg backdrop-blur-md transition-all duration-300 border ${darkMode
                                    ? "bg-white/10 hover:bg-white/20 border-white/10 text-white"
                                    : "bg-white/50 hover:bg-white/70 border-gray-200 text-gray-900"
                                    }`}
                            >
                                <span className="flex items-center gap-2">
                                    {darkMode ? <Moon size={18} /> : <Sun size={18} />}
                                    {darkMode ? "Dark Mode" : "Light Mode"}
                                </span>
                            </button>
                        </div>

                        {/* Footer */}
                        <div className="absolute bottom-6 left-6 right-6">
                            <div
                                className={`text-xs text-center ${darkMode ? "text-gray-500" : "text-gray-400"
                                    }`}
                            >
                                <div className="text-xs text-center opacity-60">
                                    <p>
                                        © {new Date().getFullYear()} Smart Support

                                    </p>
                                    <p>
                                        Built by{" "}
                                        <span className="font-semibold">Afridi Shaikh</span>
                                    </p>

                                    <p className="mt-1">Powered by AI 🤖</p>
                                </div>

                            </div>
                        </div>
                    </div>
                </aside>

                {/* Mobile Overlay */}
                {mobileMenuOpen && (
                    <div
                        className="lg:hidden fixed inset-0 bg-black/50 backdrop-blur-sm z-30"
                        onClick={() => setMobileMenuOpen(false)}
                    />
                )}
            </div>
        </>
    );
}
