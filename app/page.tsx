"use client";
import ChatContainer from "@/components/chat/ChatPage";

export default function Home() {
    return <ChatContainer />;
}


//! COde from Claude Single Page
// "use client";

// import { useState, useEffect } from "react";

// export default function RootLayout({
//   children,
// }: {
//   children: React.ReactNode;
// }) {
//   const [darkMode, setDarkMode] = useState(true);
//   const [orderCount, setOrderCount] = useState<number>(0);
//   const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
//   const [currentPage, setCurrentPage] = useState("chat");

//   useEffect(() => {
//     if (darkMode) document.documentElement.classList.add("dark");
//     else document.documentElement.classList.remove("dark");
//   }, [darkMode]);

//   useEffect(() => {
//     const saved = localStorage.getItem("orders_db");
//     if (saved) {
//       setOrderCount(JSON.parse(saved).length);
//     }
//   }, []);

//   const navigation = [
//     { id: "chat", name: "Chat", icon: "💬", href: "/" },
//     { id: "mapping", name: "Upload Data", icon: "📊", href: "/mapping" },
//   ];

//   return (
//     <html lang="en">
//       <body className="antialiased">
//         <div
//           className={`min-h-screen relative overflow-hidden transition-all duration-500 ${darkMode
//             ? "bg-slate-950"
//             : "bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50"
//             }`}
//         >
//           {/* Animated Background Orbs */}
//           <div className="fixed inset-0 overflow-hidden pointer-events-none">
//             <div
//               className={`absolute top-1/4 -left-20 w-96 h-96 rounded-full blur-3xl opacity-30 ${darkMode ? "bg-blue-600" : "bg-blue-400"
//                 }`}
//               style={{ animation: "float 20s ease-in-out infinite" }}
//             />
//             <div
//               className={`absolute bottom-1/4 -right-20 w-96 h-96 rounded-full blur-3xl opacity-30 ${darkMode ? "bg-purple-600" : "bg-purple-400"
//                 }`}
//               style={{ animation: "float 25s ease-in-out infinite reverse" }}
//             />
//             <div
//               className={`absolute top-1/2 left-1/2 w-96 h-96 rounded-full blur-3xl opacity-20 ${darkMode ? "bg-cyan-600" : "bg-cyan-400"
//                 }`}
//               style={{ animation: "float 30s ease-in-out infinite" }}
//             />
//           </div>

//           {/* Mobile Menu Button */}
//           <button
//             onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
//             className={`lg:hidden fixed top-4 left-4 z-50 p-3 rounded-xl backdrop-blur-xl border transition-all duration-300 ${darkMode
//               ? "bg-white/10 border-white/10 text-white hover:bg-white/20"
//               : "bg-white/60 border-white/40 text-gray-900 hover:bg-white/80"
//               }`}
//           >
//             <svg
//               xmlns="http://www.w3.org/2000/svg"
//               fill="none"
//               viewBox="0 0 24 24"
//               strokeWidth={2}
//               stroke="currentColor"
//               className="w-6 h-6"
//             >
//               {mobileMenuOpen ? (
//                 <path
//                   strokeLinecap="round"
//                   strokeLinejoin="round"
//                   d="M6 18L18 6M6 6l12 12"
//                 />
//               ) : (
//                 <path
//                   strokeLinecap="round"
//                   strokeLinejoin="round"
//                   d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
//                 />
//               )}
//             </svg>
//           </button>

//           {/* Sidebar */}
//           <aside
//             className={`fixed top-0 left-0 h-screen w-72 z-40 transition-transform duration-300 ${mobileMenuOpen ? "translate-x-0" : "-translate-x-full"
//               } lg:translate-x-0`}
//           >
//             <div
//               className={`h-full p-6 backdrop-blur-2xl border-r ${darkMode
//                 ? "bg-white/5 border-white/10"
//                 : "bg-white/60 border-white/40"
//                 }`}
//             >
//               {/* Logo/Header */}
//               <div className="flex items-center gap-3 mb-8">
//                 <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center shadow-lg">
//                   <span className="text-2xl">🤖</span>
//                 </div>
//                 <div>
//                   <h1
//                     className={`text-xl font-bold ${darkMode ? "text-white" : "text-gray-900"
//                       }`}
//                   >
//                     Smart Support
//                   </h1>
//                   <p
//                     className={`text-xs ${darkMode ? "text-gray-400" : "text-gray-600"
//                       }`}
//                   >
//                     AI-Powered Assistant
//                   </p>
//                 </div>
//               </div>

//               {/* Stats Card */}
//               <div
//                 className={`p-4 rounded-xl backdrop-blur-md border mb-6 ${darkMode
//                   ? "bg-white/5 border-white/10"
//                   : "bg-white/50 border-white/30"
//                   }`}
//               >
//                 <div className="flex items-center gap-3">
//                   <div
//                     className={`w-10 h-10 rounded-lg flex items-center justify-center ${darkMode ? "bg-blue-500/20" : "bg-blue-500/10"
//                       }`}
//                   >
//                     <span className="text-lg">📦</span>
//                   </div>
//                   <div>
//                     <p
//                       className={`text-xs ${darkMode ? "text-gray-400" : "text-gray-600"
//                         }`}
//                     >
//                       Orders Loaded
//                     </p>
//                     <p
//                       className={`text-xl font-bold ${darkMode ? "text-white" : "text-gray-900"
//                         }`}
//                     >
//                       {orderCount}
//                     </p>
//                   </div>
//                 </div>
//               </div>

//               {/* Navigation */}
//               <nav className="space-y-2 mb-6">
//                 {navigation.map((item) => (
//                   <button
//                     key={item.id}
//                     onClick={() => {
//                       setCurrentPage(item.id);
//                       setMobileMenuOpen(false);
//                       window.history.pushState({}, "", item.href);
//                     }}
//                     className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 ${currentPage === item.id
//                       ? "bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg shadow-blue-500/25"
//                       : darkMode
//                         ? "text-gray-400 hover:text-white hover:bg-white/5"
//                         : "text-gray-600 hover:text-gray-900 hover:bg-white/50"
//                       }`}
//                   >
//                     <span className="text-xl">{item.icon}</span>
//                     <span className="font-medium">{item.name}</span>
//                   </button>
//                 ))}
//               </nav>

//               {/* Theme Toggle */}
//               <div
//                 className={`p-4 rounded-xl backdrop-blur-md border ${darkMode
//                   ? "bg-white/5 border-white/10"
//                   : "bg-white/50 border-white/30"
//                   }`}
//               >
//                 <p
//                   className={`text-xs mb-3 ${darkMode ? "text-gray-400" : "text-gray-600"
//                     }`}
//                 >
//                   Theme
//                 </p>
//                 <button
//                   onClick={() => setDarkMode(!darkMode)}
//                   className={`w-full flex items-center justify-between px-4 py-2.5 rounded-lg backdrop-blur-md transition-all duration-300 border ${darkMode
//                     ? "bg-white/10 hover:bg-white/20 border-white/10 text-white"
//                     : "bg-white/50 hover:bg-white/70 border-gray-200 text-gray-900"
//                     }`}
//                 >
//                   <span>{darkMode ? "🌙 Dark Mode" : "☀️ Light Mode"}</span>
//                   <svg
//                     xmlns="http://www.w3.org/2000/svg"
//                     fill="none"
//                     viewBox="0 0 24 24"
//                     strokeWidth={2}
//                     stroke="currentColor"
//                     className="w-4 h-4"
//                   >
//                     <path
//                       strokeLinecap="round"
//                       strokeLinejoin="round"
//                       d="M8.25 4.5l7.5 7.5-7.5 7.5"
//                     />
//                   </svg>
//                 </button>
//               </div>

//               {/* Footer */}
//               <div className="absolute bottom-6 left-6 right-6">
//                 <div
//                   className={`text-xs text-center ${darkMode ? "text-gray-500" : "text-gray-400"
//                     }`}
//                 >
//                   <p>© 2024 Smart Support</p>
//                   <p className="mt-1">Powered by AI</p>
//                 </div>
//               </div>
//             </div>
//           </aside>

//           {/* Mobile Overlay */}
//           {mobileMenuOpen && (
//             <div
//               className="lg:hidden fixed inset-0 bg-black/50 backdrop-blur-sm z-30"
//               onClick={() => setMobileMenuOpen(false)}
//             />
//           )}

//           {/* Main Content */}
//           <main className="lg:ml-72 min-h-screen p-4 lg:p-8 relative z-10">
//             {currentPage === "chat" ? <ChatPage darkMode={darkMode} /> : <MappingPage darkMode={darkMode} setOrderCount={setOrderCount} />}
//           </main>

//           <style jsx global>{`
//             @keyframes float {
//               0%,
//               100% {
//                 transform: translateY(0) translateX(0);
//               }
//               50% {
//                 transform: translateY(-20px) translateX(20px);
//               }
//             }
//           `}</style>
//         </div>
//       </body>
//     </html>
//   );
// }

// // Chat Page Component
// function ChatPage({ darkMode }: { darkMode: boolean }) {
//   const [messages, setMessages] = useState<
//     { role: "user" | "assistant"; text: string }[]
//   >([]);
//   const [input, setInput] = useState("");
//   const [loading, setLoading] = useState(false);

//   async function sendMessage() {
//     if (!input.trim()) return;

//     const userMsg = input;
//     const newMessages: { role: "user" | "assistant"; text: string }[] = [
//       ...messages,
//       { role: "user", text: userMsg },
//     ];

//     setMessages(newMessages);
//     setInput("");
//     setLoading(true);

//     const orders_db = JSON.parse(localStorage.getItem("orders_db") || "[]");

//     try {
//       const res = await fetch("/api/chat", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({
//           message: userMsg,
//           memory: newMessages,
//           orders_db,
//         }),
//       });

//       const data = await res.json();

//       setMessages((prev) => [
//         ...prev,
//         { role: "assistant", text: data.reply },
//       ]);
//     } catch {
//       setMessages((prev) => [
//         ...prev,
//         { role: "assistant", text: "⚠️ Server error" },
//       ]);
//     }

//     setLoading(false);
//   }

//   return (
//     <div className="max-w-4xl mx-auto">
//       {/* Chat Container */}
//       <div
//         className={`rounded-3xl backdrop-blur-2xl border p-6 h-[calc(100vh-180px)] overflow-y-auto shadow-2xl transition-all duration-300 mb-4 ${darkMode
//           ? "bg-white/5 border-white/10 shadow-blue-500/10"
//           : "bg-white/40 border-white/60"
//           }`}
//       >
//         {messages.length === 0 && (
//           <div className="h-full flex flex-col items-center justify-center opacity-40">
//             <div className="w-20 h-20 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center mb-4 shadow-lg">
//               <span className="text-4xl">💬</span>
//             </div>
//             <p
//               className={`text-lg ${darkMode ? "text-gray-400" : "text-gray-600"
//                 }`}
//             >
//               Start a conversation...
//             </p>
//           </div>
//         )}

//         {messages.map((m, i) => (
//           <div
//             key={i}
//             className={`flex mb-4 ${m.role === "user" ? "justify-end" : "justify-start"
//               }`}
//           >
//             <div
//               className={`max-w-[75%] p-4 rounded-2xl text-sm leading-relaxed shadow-lg transition-all duration-300 hover:scale-[1.02] ${m.role === "user"
//                 ? "bg-gradient-to-br from-blue-500 to-purple-600 text-white rounded-br-sm shadow-blue-500/30"
//                 : darkMode
//                   ? "bg-white/10 backdrop-blur-xl border border-white/10 text-gray-100 rounded-bl-sm"
//                   : "bg-white/70 backdrop-blur-xl border border-white/40 text-gray-900 rounded-bl-sm"
//                 }`}
//             >
//               {m.text}
//             </div>
//           </div>
//         ))}

//         {loading && (
//           <div className="flex items-center gap-2 px-2">
//             <div
//               className={`flex gap-1.5 p-4 rounded-2xl backdrop-blur-xl ${darkMode
//                 ? "bg-white/10 border border-white/10"
//                 : "bg-white/70 border border-white/40"
//                 }`}
//             >
//               <span className="w-2.5 h-2.5 rounded-full bg-blue-500 animate-bounce"></span>
//               <span className="w-2.5 h-2.5 rounded-full bg-purple-500 animate-bounce delay-100"></span>
//               <span className="w-2.5 h-2.5 rounded-full bg-cyan-500 animate-bounce delay-200"></span>
//             </div>
//           </div>
//         )}
//       </div>

//       {/* Input Section */}
//       <div
//         className={`flex items-center gap-3 p-3 rounded-2xl backdrop-blur-xl border ${darkMode
//           ? "bg-white/5 border-white/10"
//           : "bg-white/60 border-white/40"
//           }`}
//       >
//         <input
//           className={`flex-1 px-4 py-3 rounded-xl outline-none transition-all duration-300 backdrop-blur-md border ${darkMode
//             ? "bg-white/5 border-white/10 text-white placeholder-gray-500 focus:bg-white/10 focus:border-blue-500/50"
//             : "bg-white/50 border-gray-200 text-gray-900 placeholder-gray-400 focus:bg-white/70 focus:border-blue-500"
//             }`}
//           value={input}
//           onChange={(e) => setInput(e.target.value)}
//           placeholder="Type your message..."
//           onKeyDown={(e) => e.key === "Enter" && sendMessage()}
//         />

//         <button
//           onClick={sendMessage}
//           disabled={!input.trim()}
//           className="p-3.5 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 disabled:from-gray-400 disabled:to-gray-500 disabled:cursor-not-allowed text-white rounded-xl shadow-lg shadow-blue-500/25 transition-all duration-300 hover:scale-105 active:scale-95"
//         >
//           <svg
//             xmlns="http://www.w3.org/2000/svg"
//             fill="none"
//             viewBox="0 0 24 24"
//             strokeWidth={2}
//             stroke="currentColor"
//             className="w-5 h-5"
//           >
//             <path
//               strokeLinecap="round"
//               strokeLinejoin="round"
//               d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5"
//             />
//           </svg>
//         </button>
//       </div>
//     </div>
//   );
// }

// // Mapping Page Component
// function MappingPage({ darkMode, setOrderCount }: { darkMode: boolean; setOrderCount: (count: number) => void }) {
//   const [rawData, setRawData] = useState<any[]>([]);
//   const [columns, setColumns] = useState<string[]>([]);
//   const [mapping, setMapping] = useState({
//     orderId: "",
//     status: "",
//     customerName: "",
//     expectedDelivery: "",
//   });
//   const [saved, setSaved] = useState(false);
//   const [activeTab, setActiveTab] = useState<"upload" | "preview">("upload");

//   function handleFileUpload(e: any) {
//     const file = e.target.files?.[0];
//     if (!file) return;

//     const reader = new FileReader();
//     reader.onload = (evt: any) => {
//       // Mock data for demo
//       const mockData = [
//         { "Order ID": "ORD001", "Status": "Delivered", "Customer": "John Doe", "Delivery Date": "2024-12-10" },
//         { "Order ID": "ORD002", "Status": "Pending", "Customer": "Jane Smith", "Delivery Date": "2024-12-15" },
//         { "Order ID": "ORD003", "Status": "Shipped", "Customer": "Bob Wilson", "Delivery Date": "2024-12-12" },
//       ];

//       setRawData(mockData);
//       if (mockData.length > 0) {
//         setColumns(Object.keys(mockData[0] as object));
//       }
//     };
//     reader.readAsBinaryString(file);
//   }

//   function saveMapping() {
//     const mapped = rawData.map((row) => ({
//       orderId: row[mapping.orderId] || "",
//       status: row[mapping.status] || "",
//       customerName: row[mapping.customerName] || "",
//       expectedDelivery: row[mapping.expectedDelivery] || "",
//     }));

//     localStorage.setItem("orders_db", JSON.stringify(mapped));
//     localStorage.setItem("orders_mapping", JSON.stringify(mapping));
//     setOrderCount(mapped.length);

//     setSaved(true);
//     setTimeout(() => setSaved(false), 3000);
//   }

//   const getMappedData = () => {
//     return rawData.map((row) => ({
//       orderId: row[mapping.orderId] || "-",
//       status: row[mapping.status] || "-",
//       customerName: row[mapping.customerName] || "-",
//       expectedDelivery: row[mapping.expectedDelivery] || "-",
//     }));
//   };

//   const getStatusColor = (status: string) => {
//     const s = status.toLowerCase();
//     if (s.includes("delivered")) return "bg-green-500/20 text-green-400 border-green-500/30";
//     if (s.includes("shipped")) return "bg-blue-500/20 text-blue-400 border-blue-500/30";
//     if (s.includes("pending")) return "bg-yellow-500/20 text-yellow-400 border-yellow-500/30";
//     return "bg-gray-500/20 text-gray-400 border-gray-500/30";
//   };

//   return (
//     <div className="max-w-6xl mx-auto">
//       {/* Tab Navigation */}
//       <div
//         className={`flex gap-2 mb-4 p-2 rounded-xl backdrop-blur-xl border ${darkMode
//           ? "bg-white/5 border-white/10"
//           : "bg-white/60 border-white/40"
//           }`}
//       >
//         <button
//           onClick={() => setActiveTab("upload")}
//           className={`flex-1 px-4 py-2.5 rounded-lg font-medium transition-all duration-300 ${activeTab === "upload"
//             ? "bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg"
//             : darkMode
//               ? "text-gray-400 hover:text-white hover:bg-white/5"
//               : "text-gray-600 hover:text-gray-900 hover:bg-white/50"
//             }`}
//         >
//           📤 Upload & Map
//         </button>
//         <button
//           onClick={() => setActiveTab("preview")}
//           className={`flex-1 px-4 py-2.5 rounded-lg font-medium transition-all duration-300 ${activeTab === "preview"
//             ? "bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg"
//             : darkMode
//               ? "text-gray-400 hover:text-white hover:bg-white/5"
//               : "text-gray-600 hover:text-gray-900 hover:bg-white/50"
//             }`}
//           disabled={rawData.length === 0}
//         >
//           👁️ Preview Data
//         </button>
//       </div>

//       {/* Upload Tab */}
//       {activeTab === "upload" && (
//         <div
//           className={`rounded-2xl backdrop-blur-xl border p-6 ${darkMode
//             ? "bg-white/5 border-white/10 shadow-2xl"
//             : "bg-white/60 border-white/40 shadow-xl"
//             }`}
//         >
//           <div className="mb-6">
//             <div
//               className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-all duration-300 ${darkMode
//                 ? "border-white/20 hover:border-blue-500/50 hover:bg-white/5"
//                 : "border-gray-300 hover:border-blue-500 hover:bg-white/50"
//                 }`}
//             >
//               <input
//                 type="file"
//                 accept=".xlsx,.xls"
//                 onChange={handleFileUpload}
//                 className="hidden"
//                 id="file-upload"
//               />
//               <label htmlFor="file-upload" className="cursor-pointer">
//                 <div className="w-16 h-16 mx-auto mb-3 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
//                   <span className="text-3xl">📁</span>
//                 </div>
//                 <p
//                   className={`text-lg font-medium mb-1 ${darkMode ? "text-white" : "text-gray-900"
//                     }`}
//                 >
//                   Click to upload Excel file
//                 </p>
//                 <p
//                   className={`text-sm ${darkMode ? "text-gray-400" : "text-gray-600"
//                     }`}
//                 >
//                   Supports .xlsx and .xls files
//                 </p>
//               </label>
//             </div>
//           </div>

//           {columns.length > 0 && (
//             <>
//               <div
//                 className={`rounded-xl backdrop-blur-md border p-5 mb-5 ${darkMode
//                   ? "bg-white/5 border-white/10"
//                   : "bg-white/50 border-white/30"
//                   }`}
//               >
//                 <h2
//                   className={`text-lg font-semibold mb-4 ${darkMode ? "text-white" : "text-gray-900"
//                     }`}
//                 >
//                   🗺️ Map Your Columns
//                 </h2>

//                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                   {Object.keys(mapping).map((key) => (
//                     <div key={key}>
//                       <label
//                         className={`block text-sm font-medium mb-2 capitalize ${darkMode ? "text-gray-300" : "text-gray-700"
//                           }`}
//                       >
//                         {key.replace(/([A-Z])/g, " $1").trim()}
//                       </label>
//                       <select
//                         value={mapping[key as keyof typeof mapping]}
//                         onChange={(e) =>
//                           setMapping({ ...mapping, [key]: e.target.value })
//                         }
//                         className={`w-full px-4 py-2.5 rounded-lg outline-none transition-all duration-300 backdrop-blur-md border ${darkMode
//                           ? "bg-white/5 border-white/10 text-white"
//                           : "bg-white/50 border-gray-200 text-gray-900"
//                           }`}
//                       >
//                         <option value="">Select column</option>
//                         {columns.map((col) => (
//                           <option key={col} value={col}>
//                             {col}
//                           </option>
//                         ))}
//                       </select>
//                     </div>
//                   ))}
//                 </div>

//                 <button
//                   onClick={saveMapping}
//                   disabled={!Object.values(mapping).every((v) => v)}
//                   className="mt-5 w-full px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 disabled:from-gray-400 disabled:to-gray-500 text-white rounded-xl shadow-lg transition-all duration-300 font-medium"
//                 >
//                   💾 Save Mapping
//                 </button>

//                 {saved && (
//                   <div className="mt-4 p-4 rounded-lg bg-green-500/20 border border-green-500/30 text-green-400 text-center font-medium">
//                     ✅ Mapping Saved Successfully!
//                   </div>
//                 )}
//               </div>

//               <div className="grid grid-cols-3 gap-4">
//                 <div
//                   className={`p-4 rounded-xl ${darkMode
//                     ? "bg-blue-500/10 border border-blue-500/20"
//                     : "bg-blue-500/10 border border-blue-500/30"
//                     }`}
//                 >
//                   <p className={darkMode ? "text-gray-400" : "text-gray-600"}>
//                     Total Rows
//                   </p>
//                   <p className="text-2xl font-bold text-blue-400">
//                     {rawData.length}
//                   </p>
//                 </div>
//                 <div
//                   className={`p-4 rounded-xl ${darkMode
//                     ? "bg-purple-500/10 border border-purple-500/20"
//                     : "bg-purple-500/10 border border-purple-500/30"
//                     }`}
//                 >
//                   <p className={darkMode ? "text-gray-400" : "text-gray-600"}>
//                     Columns
//                   </p>
//                   <p className="text-2xl font-bold text-purple-400">
//                     {columns.length}
//                   </p>
//                 </div>
//                 <div
//                   className={`p-4 rounded-xl ${darkMode
//                     ? "bg-green-500/10 border border-green-500/20"
//                     : "bg-green-500/10 border border-green-500/30"
//                     }`}
//                 >
//                   <p className={darkMode ? "text-gray-400" : "text-gray-600"}>
//                     Mapped
//                   </p>
//                   <p className="text-2xl font-bold text-green-400">
//                     {Object.values(mapping).filter((v) => v).length}/4
//                   </p>
//                 </div>
//               </div>
//             </>
//           )}
//         </div>
//       )}

//       {/* Preview Tab */}
//       {activeTab === "preview" && (
//         <div
//           className={`rounded-2xl backdrop-blur-xl border p-6 ${darkMode
//             ? "bg-white/5 border-white/10 shadow-2xl"
//             : "bg-white/60 border-white/40 shadow-xl"
//             }`}
//         >
//           <div className="overflow-x-auto">
//             <table className="w-full">
//               <thead>
//                 <tr
//                   className={`border-b ${darkMode ? "border-white/10" : "border-gray-200"
//                     }`}
//                 >
//                   {["Order ID", "Status", "Customer Name", "Expected Delivery"].map(
//                     (header) => (
//                       <th
//                         key={header}
//                         className={`px-4 py-3 text-left text-sm font-semibold ${darkMode ? "text-gray-300" : "text-gray-700"
//                           }`}
//                       >
//                         {header}
//                       </th>
//                     )
//                   )}
//                 </tr>
//               </thead>
//               <tbody>
//                 {getMappedData().map((row, i) => (
//                   <tr
//                     key={i}
//                     className={`border-b ${darkMode
//                       ? "border-white/5 hover:bg-white/5"
//                       : "border-gray-100 hover:bg-white/50"
//                       }`}
//                   >
//                     <td
//                       className={`px-4 py-3 text-sm ${darkMode ? "text-gray-300" : "text-gray-700"
//                         }`}
//                     >
//                       {row.orderId}
//                     </td>
//                     <td className="px-4 py-3 text-sm">
//                       <span
//                         className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(
//                           row.status
//                         )}`}
//                       >
//                         {row.status}
//                       </span>
//                     </td>
//                     <td
//                       className={`px-4 py-3 text-sm ${darkMode ? "text-gray-300" : "text-gray-700"
//                         }`}
//                     >
//                       {row.customerName}
//                     </td>
//                     <td
//                       className={`px-4 py-3 text-sm ${darkMode ? "text-gray-400" : "text-gray-600"
//                         }`}
//                     >
//                       {row.expectedDelivery}
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }