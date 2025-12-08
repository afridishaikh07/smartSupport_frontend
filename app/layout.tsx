"use client";
import { useThemeStore } from "@/store/useThemeStore";
import Sidebar from "@/components/layout/Sidebar";
import "./globals.css";

export default function Layout({ children }) {
  const { darkMode } = useThemeStore();

  return (
    <html lang="en">
      <body className={darkMode ? "dark bg-slate-900" : "bg-gray-50"}>
        <Sidebar />
        <main className="lg:ml-72 p-6">{children}</main>
      </body>
    </html>
  );
}
