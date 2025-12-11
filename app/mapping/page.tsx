
"use client";
import { useState, useEffect } from "react";
import { useThemeStore } from "@/store/useThemeStore";
import { Check, Eye, FileUp, Moon, Save, Upload, Map, Download, RefreshCw } from "lucide-react";
import { useOrderStore } from "@/store/useOrderStore";
import * as XLSX from "xlsx";

export default function MappingPage() {
    const { darkMode, toggleTheme } = useThemeStore();

    const { orders, setOrders, mapping, setMapping, updateOrderCount } = useOrderStore();
    const [uploading, setUploading] = useState(false);
    const [rawData, setRawData] = useState<any[]>([]);
    const [columns, setColumns] = useState<string[]>([]);
    const [errorMsg, setErrorMsg] = useState("");
    const [saved, setSaved] = useState(false);
    const [activeTab, setActiveTab] = useState<"upload" | "preview">("upload");


    useEffect(() => {
        if (orders.length > 0) {
            setRawData(orders);
            setColumns(Object.keys(orders[0]));
        }

        // load saved mapping from localStorage if it exists
        const savedMapping = localStorage.getItem("orders_mapping");

        if (savedMapping) {
            setMapping(JSON.parse(savedMapping));
        }
    }, []);

    // ---- BUTTON ACTIONS ----

    // Download sample template from /public folder
    const downloadSample = () => {
        const link = document.createElement("a");
        link.href = "/sample-orders.xlsx";
        link.download = "sample-orders.xlsx";
        link.click();
    };

    // Load the sample file directly into mapping system
    const loadSampleData = async () => {
        try {
            const res = await fetch("/sample-orders.xlsx");
            const arrayBuffer = await res.arrayBuffer();
            const workbook = XLSX.read(arrayBuffer);

            const sheetName = workbook.SheetNames[0];
            const parsed = XLSX.utils.sheet_to_json(workbook.Sheets[sheetName]);

            if (!parsed.length) return alert("Sample file is empty.");

            setRawData(parsed);
            setColumns(Object.keys(parsed[0]));

            // // Auto-map using existing function if exists
            // if (typeof autoMapColumns === "function") {
            //     autoMapColumns(parsed);
            // }

            // optionally save instantly
            // setOrders(parsed);
            // updateOrderCount();

            alert("📦 Sample Data Loaded Successfully!");

        } catch (err) {
            alert("⚠️ Unable to load sample file.");
        }
    };


    async function handleFileUpload(e: any) {
        const file = e.target.files?.[0];
        if (!file) return;

        setUploading(true);
        setErrorMsg("");

        try {
            const reader = new FileReader();
            reader.onload = (event: any) => {
                const data = event.target.result;
                const workbook = XLSX.read(data, { type: "binary" });

                const sheetName = workbook.SheetNames[0];
                const sheet = XLSX.utils.sheet_to_json(workbook.Sheets[sheetName]);

                if (!sheet.length) {
                    setErrorMsg("❌ The file is empty.");
                    setUploading(false);
                    return;
                }

                const detectedColumns = Object.keys(sheet[0]).map((c) =>
                    c.toLowerCase().trim()
                );

                setRawData(sheet);
                setColumns(Object.keys(sheet[0]));

                // 🔍 Mapping Rules for 13 fields
                const mappingRules: Record<string, string[]> = {
                    orderId: ["order id", "order", "tracking", "id"],
                    customerName: ["customer", "customer name", "name"],
                    email: ["email", "mail", "email id", "gmail"],
                    phone: ["phone", "mobile", "contact", "mobile number", "number"],
                    status: ["status", "order status", "state"],
                    expectedDelivery: ["expected delivery", "delivery date", "eta", "arrival"],
                    orderDate: ["order date", "date placed", "placed", "purchase date"],
                    paymentStatus: ["payment status", "payment", "paid", "unpaid"],
                    billingRef: ["billing reference", "invoice id", "billing id", "reference"],
                    complaintType: ["complaint", "issue type", "problem"],
                    issueNotes: ["notes", "remarks", "comments", "message"],
                    refundStatus: ["refund", "refund status", "reimbursement"],
                    lastUpdated: ["last updated", "updated", "update date"],
                };

                const newMapping: any = {};

                Object.entries(mappingRules).forEach(([fieldKey, keywords]) => {
                    const match = detectedColumns.find((col) =>
                        keywords.some((kw) => col.includes(kw))
                    );

                    if (match) {
                        const originalColumn = Object.keys(sheet[0]).find((x) =>
                            x.toLowerCase().trim() === match
                        );

                        newMapping[fieldKey] = originalColumn ?? "";
                    } else {
                        newMapping[fieldKey] = ""; // no match — keep blank for manual
                    }
                });

                setMapping(newMapping);
                localStorage.setItem("orders_mapping", JSON.stringify(newMapping));

            };

            reader.readAsBinaryString(file);
        } catch (err) {
            setErrorMsg("❌ Failed to read file. Make sure it's a valid Excel format.");
        }

        setUploading(false);
    }


    function saveMapping() {
        if (!rawData.length) return;

        const missing = Object.entries(mapping)
            .filter(([_, value]) => !value)
            .map(([key]) => key);

        if (missing.length) {
            setErrorMsg(`⚠️ Missing columns: ${missing.join(", ")}`);
            return;
        }

        const mapped = rawData.map((row: any) => ({
            orderId: row[mapping.orderId] || "",
            status: row[mapping.status] || "",
            customerName: row[mapping.customerName] || "",
            expectedDelivery: row[mapping.expectedDelivery] || "",
        }));

        setOrders(mapped);
        updateOrderCount();
        setSaved(true);

        setTimeout(() => setSaved(false), 3000);
    }

    const getMappedData = () => {
        const source = rawData.length > 0 ? rawData : orders;

        return source.map((row) => {
            const result: any = {};

            Object.keys(mapping).forEach((key) => {
                result[key] = row[mapping[key as keyof typeof mapping]] ?? row[key] ?? "-";
            });

            return result;
        });
    };

    const getStatusColor = (status: string) => {
        const s = status.toLowerCase();
        if (s.includes("delivered")) return "bg-green-500/20 text-green-400 border-green-500/30";
        if (s.includes("shipped")) return "bg-blue-500/20 text-blue-400 border-blue-500/30";
        if (s.includes("pending")) return "bg-yellow-500/20 text-yellow-400 border-yellow-500/30";
        return "bg-gray-500/20 text-gray-400 border-gray-500/30";
    };

    return (
        <div className="max-w-6xl mx-auto">
            {/* Tab Navigation */}
            <div
                className={`flex gap-2 mb-4 p-2 rounded-xl backdrop-blur-xl border ${darkMode
                    ? "bg-white/5 border-white/10"
                    : "bg-white/60 border-white/40"
                    }`}
            >
                <button
                    onClick={() => setActiveTab("upload")}
                    className={`flex-1 px-4 py-2.5 rounded-lg font-medium transition-all duration-300 ${activeTab === "upload"
                        ? "bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg"
                        : darkMode
                            ? "text-gray-400 hover:text-white hover:bg-white/5"
                            : "text-gray-600 hover:text-gray-900 hover:bg-white/50"
                        }`}
                >

                    <span className="flex justify-center items-center gap-2">
                        {<Upload size={18} />}
                        Upload & Map
                    </span>


                </button>
                <button
                    onClick={() => setActiveTab("preview")}
                    className={`flex-1 px-4 py-2.5 rounded-lg font-medium transition-all duration-300 ${activeTab === "preview"
                        ? "bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg"
                        : darkMode
                            ? "text-gray-400 hover:text-white hover:bg-white/5"
                            : "text-gray-600 hover:text-gray-900 hover:bg-white/50"
                        }`}
                    disabled={rawData.length === 0}
                >
                    <span className="flex justify-center items-center gap-2">
                        {<Eye size={18} />}
                        Preview Data
                    </span>

                </button>
            </div>

            <div className="flex gap-3 mb-4">
                <button
                    onClick={downloadSample}
                    className="px-4 py-2 bg-gray-900 text-white rounded-xl flex items-center gap-2 hover:scale-105 transition"
                >
                    <Download size={18} /> Download Example Format
                </button>

                <button
                    onClick={loadSampleData}
                    className="px-4 py-2 bg-green-600 text-white rounded-xl flex items-center gap-2 hover:scale-105 transition"
                >
                    <RefreshCw size={18} /> Load Sample Data
                </button>
            </div>


            {/* Upload Tab */}
            {activeTab === "upload" && (
                <div
                    className={`rounded-2xl backdrop-blur-xl border p-6 ${darkMode
                        ? "bg-white/5 border-white/10 shadow-2xl"
                        : "bg-white/60 border-white/40 shadow-xl"
                        }`}
                >
                    <div className="mb-6">
                        <div
                            className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-all duration-300 ${darkMode
                                ? "border-white/20 hover:border-blue-500/50 hover:bg-white/5"
                                : "border-gray-300 hover:border-blue-500 hover:bg-white/50"
                                }`}
                        >
                            <input
                                type="file"
                                accept=".xlsx,.xls"
                                onChange={handleFileUpload}
                                className="hidden"
                                id="file-upload"
                            />
                            <label htmlFor="file-upload" className="cursor-pointer">
                                <div className="w-16 h-16 mx-auto mb-3 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                                    <FileUp size={40} color="#ffffff" />
                                </div>
                                <p
                                    className={`text-lg font-medium mb-1 ${darkMode ? "text-white" : "text-gray-900"
                                        }`}
                                >
                                    Click to upload Excel file
                                </p>
                                <p
                                    className={`text-sm ${darkMode ? "text-gray-400" : "text-gray-600"
                                        }`}
                                >
                                    Supports .xlsx and .xls files
                                </p>
                            </label>
                        </div>
                    </div>

                    {columns.length > 0 && (
                        <>
                            <div
                                className={`rounded-xl backdrop-blur-md border p-5 mb-5 ${darkMode
                                    ? "bg-white/5 border-white/10"
                                    : "bg-white/50 border-white/30"
                                    }`}
                            >
                                <h2
                                    className={`text-lg font-semibold mb-4 ${darkMode ? "text-white" : "text-gray-900"
                                        }`}
                                >
                                    <span className="flex items-center gap-2">
                                        {<Map size={18} />}
                                        Map Your Columns
                                    </span>
                                </h2>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    {Object.keys(mapping).map((key) => (
                                        <div key={key}>
                                            <label
                                                className={`block text-sm font-medium mb-2 capitalize ${darkMode ? "text-gray-300" : "text-gray-700"
                                                    }`}
                                            >
                                                {key.replace(/([A-Z])/g, " $1").trim()}
                                            </label>
                                            <select
                                                value={mapping[key as keyof typeof mapping]}
                                                onChange={(e) =>
                                                    setMapping({ ...mapping, [key]: e.target.value })
                                                }
                                                className={`w-full px-4 py-2.5 rounded-lg outline-none transition-all duration-300 backdrop-blur-md border ${darkMode
                                                    ? "bg-white/5 border-white/10 text-white"
                                                    : "bg-white/50 border-gray-200 text-gray-900"
                                                    }`}
                                            >
                                                <option value="">Select column</option>
                                                {columns.map((col) => (
                                                    <option key={col} value={col}>
                                                        {col}
                                                    </option>
                                                ))}
                                            </select>
                                        </div>
                                    ))}
                                </div>

                                <button
                                    onClick={saveMapping}
                                    disabled={!Object.values(mapping).every((v) => v)}
                                    className="mt-5 w-full px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 disabled:from-gray-400 disabled:to-gray-500 text-white rounded-xl shadow-lg transition-all duration-300 font-medium"
                                >
                                    <span className="flex justify-center items-center gap-2">
                                        {<Save size={18} />}
                                        Save Mapping
                                    </span>
                                </button>

                                {saved && (
                                    <div className="mt-4 p-4 rounded-lg bg-green-500/20 border border-green-500/30 text-green-400 text-center font-medium">
                                        <span className="flex justify-center items-center gap-2">
                                            {<Check size={18} />}
                                            Save Mapping
                                        </span>
                                    </div>
                                )}
                            </div>

                            <div className="grid grid-cols-3 gap-4">
                                <div
                                    className={`p-4 rounded-xl ${darkMode
                                        ? "bg-blue-500/10 border border-blue-500/20"
                                        : "bg-blue-500/10 border border-blue-500/30"
                                        }`}
                                >
                                    <p className={darkMode ? "text-gray-400" : "text-gray-600"}>
                                        Total Rows
                                    </p>
                                    <p className="text-2xl font-bold text-blue-400">
                                        {rawData.length}
                                    </p>
                                </div>
                                <div
                                    className={`p-4 rounded-xl ${darkMode
                                        ? "bg-purple-500/10 border border-purple-500/20"
                                        : "bg-purple-500/10 border border-purple-500/30"
                                        }`}
                                >
                                    <p className={darkMode ? "text-gray-400" : "text-gray-600"}>
                                        Columns
                                    </p>
                                    <p className="text-2xl font-bold text-purple-400">
                                        {columns.length}
                                    </p>
                                </div>
                                <div
                                    className={`p-4 rounded-xl ${darkMode
                                        ? "bg-green-500/10 border border-green-500/20"
                                        : "bg-green-500/10 border border-green-500/30"
                                        }`}
                                >
                                    <p className={darkMode ? "text-gray-400" : "text-gray-600"}>
                                        Mapped
                                    </p>
                                    <p className="text-2xl font-bold text-green-400">
                                        {Object.values(mapping).filter((v) => v).length}/13
                                    </p>
                                </div>
                            </div>
                        </>
                    )}
                </div>
            )}

            {/* Preview Tab */}
            {activeTab === "preview" && (
                <div
                    className={`rounded-2xl backdrop-blur-xl border p-6 ${darkMode
                        ? "bg-white/5 border-white/10 shadow-2xl"
                        : "bg-white/60 border-white/40 shadow-xl"
                        }`}
                >
                    <div className="overflow-x-auto">
                        <table className="w-full border rounded-lg">
                            <thead>
                                <tr className={`border-b ${darkMode ? "border-white/10" : "border-gray-300"}`}>
                                    {Object.keys(mapping).map((key) => (
                                        <th
                                            key={key}
                                            className={`px-4 py-3 text-left text-sm font-semibold ${darkMode ? "text-gray-300" : "text-gray-700"
                                                }`}
                                        >
                                            {key.replace(/([A-Z])/g, " $1").trim()}
                                        </th>
                                    ))}
                                </tr>
                            </thead>

                            <tbody>
                                {getMappedData().map((row, i) => (
                                    <tr
                                        key={i}
                                        className={`border-b ${darkMode
                                            ? "border-white/5 hover:bg-white/5"
                                            : "border-gray-100 hover:bg-gray-50"
                                            }`}
                                    >
                                        {Object.keys(mapping).map((key) => (
                                            <td
                                                key={key}
                                                className={`px-4 py-3 text-sm ${darkMode ? "text-gray-300" : "text-gray-700"
                                                    }`}
                                            >
                                                {row[key]}
                                            </td>
                                        ))}
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                </div>
            )}
        </div>
    );
}

// "use client";

// import { useState } from "react";

// export default function MappingPage() {
//     const [rawData, setRawData] = useState<any[]>([]);
//     const [columns, setColumns] = useState<string[]>([]);
//     const [mapping, setMapping] = useState({
//         orderId: "",
//         status: "",
//         customerName: "",
//         expectedDelivery: "",
//     });
//     const [saved, setSaved] = useState(false);
//     const [darkMode, setDarkMode] = useState(true);
//     const [activeTab, setActiveTab] = useState<"upload" | "preview">("upload");

//     function handleFileUpload(e: any) {
//         const file = e.target.files?.[0];
//         if (!file) return;

//         const reader = new FileReader();

//         reader.onload = (evt: any) => {
//             const bstr = evt.target.result;
//             // Mock XLSX parsing - replace with actual XLSX.read in your project
//             const mockData = [
//                 { "Order ID": "ORD001", "Status": "Delivered", "Customer": "John Doe", "Delivery Date": "2024-12-10" },
//                 { "Order ID": "ORD002", "Status": "Pending", "Customer": "Jane Smith", "Delivery Date": "2024-12-15" },
//                 { "Order ID": "ORD003", "Status": "Shipped", "Customer": "Bob Wilson", "Delivery Date": "2024-12-12" },
//             ];

//             setRawData(mockData);
//             if (mockData.length > 0) {
//                 setColumns(Object.keys(mockData[0] as object));
//             }
//         };

//         reader.readAsBinaryString(file);
//     }

//     function saveMapping() {
//         const mapped = rawData.map((row) => ({
//             orderId: row[mapping.orderId] || "",
//             status: row[mapping.status] || "",
//             customerName: row[mapping.customerName] || "",
//             expectedDelivery: row[mapping.expectedDelivery] || "",
//         }));

//         localStorage.setItem("orders_db", JSON.stringify(mapped));
//         localStorage.setItem("orders_mapping", JSON.stringify(mapping));

//         setSaved(true);
//         setTimeout(() => setSaved(false), 3000);
//     }

//     const getMappedData = () => {
//         return rawData.map((row) => ({
//             orderId: row[mapping.orderId] || "-",
//             status: row[mapping.status] || "-",
//             customerName: row[mapping.customerName] || "-",
//             expectedDelivery: row[mapping.expectedDelivery] || "-",
//         }));
//     };

//     const getStatusColor = (status: string) => {
//         const s = status.toLowerCase();
//         if (s.includes("delivered")) return "bg-green-500/20 text-green-400 border-green-500/30";
//         if (s.includes("shipped")) return "bg-blue-500/20 text-blue-400 border-blue-500/30";
//         if (s.includes("pending")) return "bg-yellow-500/20 text-yellow-400 border-yellow-500/30";
//         return "bg-gray-500/20 text-gray-400 border-gray-500/30";
//     };

//     return (
//         <div
//             className={`min-h-screen px-4 py-8 relative overflow-hidden transition-all duration-500 ${darkMode ? "bg-slate-950" : "bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50"
//                 }`}
//         >
//             {/* Animated Background Orbs */}
//             <div className="fixed inset-0 overflow-hidden pointer-events-none">
//                 <div
//                     className={`absolute top-1/4 -left-20 w-96 h-96 rounded-full blur-3xl opacity-30 ${darkMode ? "bg-blue-600" : "bg-blue-400"
//                         }`}
//                     style={{ animation: "float 20s ease-in-out infinite" }}
//                 />
//                 <div
//                     className={`absolute bottom-1/4 -right-20 w-96 h-96 rounded-full blur-3xl opacity-30 ${darkMode ? "bg-purple-600" : "bg-purple-400"
//                         }`}
//                     style={{ animation: "float 25s ease-in-out infinite reverse" }}
//                 />
//             </div>

//             <div className="max-w-6xl mx-auto relative z-10">
//                 {/* Header */}
//                 <div
//                     className={`flex justify-between items-center mb-6 p-4 rounded-2xl backdrop-blur-xl border ${darkMode
//                         ? "bg-white/5 border-white/10 shadow-2xl shadow-blue-500/10"
//                         : "bg-white/60 border-white/40 shadow-xl"
//                         }`}
//                 >
//                     <div className="flex items-center gap-3">
//                         <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center shadow-lg">
//                             <span className="text-2xl">📊</span>
//                         </div>
//                         <div>
//                             <h1
//                                 className={`text-2xl font-bold ${darkMode ? "text-white" : "text-gray-900"
//                                     }`}
//                             >
//                                 Data Mapping
//                             </h1>
//                             <p
//                                 className={`text-xs ${darkMode ? "text-gray-400" : "text-gray-600"
//                                     }`}
//                             >
//                                 Upload and map your order data
//                             </p>
//                         </div>
//                     </div>

//                     <div className="flex items-center gap-3">
//                         <button
//                             onClick={() => setDarkMode(!darkMode)}
//                             className={`px-4 py-2.5 rounded-xl backdrop-blur-md transition-all duration-300 border ${darkMode
//                                 ? "bg-white/10 hover:bg-white/20 border-white/10 text-white"
//                                 : "bg-white/50 hover:bg-white/70 border-gray-200 text-gray-900"
//                                 }`}
//                         >
//                             {darkMode ? "🌙" : "☀️"}
//                         </button>

//                         <button
//                             onClick={() => (window.location.href = "/")}
//                             className="px-5 py-2.5 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white rounded-xl shadow-lg shadow-blue-500/25 transition-all duration-300 font-medium"
//                         >
//                             ← Back to Chat
//                         </button>
//                     </div>
//                 </div>

//                 {/* Tab Navigation */}
//                 <div
//                     className={`flex gap-2 mb-4 p-2 rounded-xl backdrop-blur-xl border ${darkMode
//                         ? "bg-white/5 border-white/10"
//                         : "bg-white/60 border-white/40"
//                         }`}
//                 >
//                     <button
//                         onClick={() => setActiveTab("upload")}
//                         className={`flex-1 px-4 py-2.5 rounded-lg font-medium transition-all duration-300 ${activeTab === "upload"
//                             ? "bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg"
//                             : darkMode
//                                 ? "text-gray-400 hover:text-white hover:bg-white/5"
//                                 : "text-gray-600 hover:text-gray-900 hover:bg-white/50"
//                             }`}
//                     >
//                         📤 Upload & Map
//                     </button>
//                     <button
//                         onClick={() => setActiveTab("preview")}
//                         className={`flex-1 px-4 py-2.5 rounded-lg font-medium transition-all duration-300 ${activeTab === "preview"
//                             ? "bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg"
//                             : darkMode
//                                 ? "text-gray-400 hover:text-white hover:bg-white/5"
//                                 : "text-gray-600 hover:text-gray-900 hover:bg-white/50"
//                             }`}
//                         disabled={rawData.length === 0}
//                     >
//                         👁️ Preview Data
//                     </button>
//                 </div>

//                 {/* Upload & Map Tab */}
//                 {activeTab === "upload" && (
//                     <div
//                         className={`rounded-2xl backdrop-blur-xl border p-6 ${darkMode
//                             ? "bg-white/5 border-white/10 shadow-2xl shadow-blue-500/10"
//                             : "bg-white/60 border-white/40 shadow-xl"
//                             }`}
//                     >
//                         {/* File Upload Section */}
//                         <div className="mb-6">
//                             <label
//                                 className={`block text-sm font-medium mb-3 ${darkMode ? "text-gray-300" : "text-gray-700"
//                                     }`}
//                             >
//                                 Upload Excel File
//                             </label>
//                             <div
//                                 className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-all duration-300 ${darkMode
//                                     ? "border-white/20 hover:border-blue-500/50 hover:bg-white/5"
//                                     : "border-gray-300 hover:border-blue-500 hover:bg-white/50"
//                                     }`}
//                             >
//                                 <input
//                                     type="file"
//                                     accept=".xlsx,.xls"
//                                     onChange={handleFileUpload}
//                                     className="hidden"
//                                     id="file-upload"
//                                 />
//                                 <label htmlFor="file-upload" className="cursor-pointer">
//                                     <div className="w-16 h-16 mx-auto mb-3 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
//                                         <span className="text-3xl">📁</span>
//                                     </div>
//                                     <p
//                                         className={`text-lg font-medium mb-1 ${darkMode ? "text-white" : "text-gray-900"
//                                             }`}
//                                     >
//                                         Click to upload or drag and drop
//                                     </p>
//                                     <p
//                                         className={`text-sm ${darkMode ? "text-gray-400" : "text-gray-600"
//                                             }`}
//                                     >
//                                         Excel files (.xlsx, .xls)
//                                     </p>
//                                 </label>
//                             </div>
//                         </div>

//                         {/* Mapping Section */}
//                         {columns.length > 0 && (
//                             <div
//                                 className={`rounded-xl backdrop-blur-md border p-5 mb-5 ${darkMode
//                                     ? "bg-white/5 border-white/10"
//                                     : "bg-white/50 border-white/30"
//                                     }`}
//                             >
//                                 <h2
//                                     className={`text-lg font-semibold mb-4 flex items-center gap-2 ${darkMode ? "text-white" : "text-gray-900"
//                                         }`}
//                                 >
//                                     <span className="text-xl">🗺️</span> Map Your Columns
//                                 </h2>

//                                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                                     {Object.keys(mapping).map((key) => (
//                                         <div key={key}>
//                                             <label
//                                                 className={`block text-sm font-medium mb-2 capitalize ${darkMode ? "text-gray-300" : "text-gray-700"
//                                                     }`}
//                                             >
//                                                 {key.replace(/([A-Z])/g, " $1").trim()}
//                                             </label>
//                                             <select
//                                                 value={mapping[key as keyof typeof mapping]}
//                                                 onChange={(e) =>
//                                                     setMapping({ ...mapping, [key]: e.target.value })
//                                                 }
//                                                 className={`w-full px-4 py-2.5 rounded-lg outline-none transition-all duration-300 backdrop-blur-md border ${darkMode
//                                                     ? "bg-white/5 border-white/10 text-white focus:bg-white/10 focus:border-blue-500/50"
//                                                     : "bg-white/50 border-gray-200 text-gray-900 focus:bg-white/70 focus:border-blue-500"
//                                                     }`}
//                                             >
//                                                 <option value="">Select column</option>
//                                                 {columns.map((col) => (
//                                                     <option key={col} value={col}>
//                                                         {col}
//                                                     </option>
//                                                 ))}
//                                             </select>
//                                         </div>
//                                     ))}
//                                 </div>

//                                 <button
//                                     onClick={saveMapping}
//                                     disabled={!Object.values(mapping).every((v) => v)}
//                                     className="mt-5 w-full px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 disabled:from-gray-400 disabled:to-gray-500 disabled:cursor-not-allowed text-white rounded-xl shadow-lg shadow-blue-500/25 transition-all duration-300 font-medium"
//                                 >
//                                     💾 Save Mapping
//                                 </button>

//                                 {saved && (
//                                     <div
//                                         className="mt-4 p-4 rounded-lg bg-green-500/20 border border-green-500/30 text-green-400 text-center font-medium animate-pulse"
//                                     >
//                                         ✅ Mapping Saved Successfully!
//                                     </div>
//                                 )}
//                             </div>
//                         )}

//                         {/* Stats */}
//                         {rawData.length > 0 && (
//                             <div className="grid grid-cols-3 gap-4">
//                                 <div
//                                     className={`p-4 rounded-xl backdrop-blur-md border ${darkMode
//                                         ? "bg-blue-500/10 border-blue-500/20"
//                                         : "bg-blue-500/10 border-blue-500/30"
//                                         }`}
//                                 >
//                                     <p
//                                         className={`text-sm mb-1 ${darkMode ? "text-gray-400" : "text-gray-600"
//                                             }`}
//                                     >
//                                         Total Rows
//                                     </p>
//                                     <p className="text-2xl font-bold text-blue-400">
//                                         {rawData.length}
//                                     </p>
//                                 </div>
//                                 <div
//                                     className={`p-4 rounded-xl backdrop-blur-md border ${darkMode
//                                         ? "bg-purple-500/10 border-purple-500/20"
//                                         : "bg-purple-500/10 border-purple-500/30"
//                                         }`}
//                                 >
//                                     <p
//                                         className={`text-sm mb-1 ${darkMode ? "text-gray-400" : "text-gray-600"
//                                             }`}
//                                     >
//                                         Columns
//                                     </p>
//                                     <p className="text-2xl font-bold text-purple-400">
//                                         {columns.length}
//                                     </p>
//                                 </div>
//                                 <div
//                                     className={`p-4 rounded-xl backdrop-blur-md border ${darkMode
//                                         ? "bg-green-500/10 border-green-500/20"
//                                         : "bg-green-500/10 border-green-500/30"
//                                         }`}
//                                 >
//                                     <p
//                                         className={`text-sm mb-1 ${darkMode ? "text-gray-400" : "text-gray-600"
//                                             }`}
//                                     >
//                                         Mapped
//                                     </p>
//                                     <p className="text-2xl font-bold text-green-400">
//                                         {Object.values(mapping).filter((v) => v).length}/4
//                                     </p>
//                                 </div>
//                             </div>
//                         )}
//                     </div>
//                 )}

//                 {/* Preview Data Tab */}
//                 {activeTab === "preview" && (
//                     <div
//                         className={`rounded-2xl backdrop-blur-xl border p-6 ${darkMode
//                             ? "bg-white/5 border-white/10 shadow-2xl shadow-blue-500/10"
//                             : "bg-white/60 border-white/40 shadow-xl"
//                             }`}
//                     >
//                         <h2
//                             className={`text-lg font-semibold mb-4 flex items-center gap-2 ${darkMode ? "text-white" : "text-gray-900"
//                                 }`}
//                         >
//                             <span className="text-xl">📋</span> Data Preview
//                         </h2>

//                         <div className="overflow-x-auto">
//                             <table className="w-full">
//                                 <thead>
//                                     <tr
//                                         className={`border-b ${darkMode ? "border-white/10" : "border-gray-200"
//                                             }`}
//                                     >
//                                         <th
//                                             className={`px-4 py-3 text-left text-sm font-semibold ${darkMode ? "text-gray-300" : "text-gray-700"
//                                                 }`}
//                                         >
//                                             Order ID
//                                         </th>
//                                         <th
//                                             className={`px-4 py-3 text-left text-sm font-semibold ${darkMode ? "text-gray-300" : "text-gray-700"
//                                                 }`}
//                                         >
//                                             Status
//                                         </th>
//                                         <th
//                                             className={`px-4 py-3 text-left text-sm font-semibold ${darkMode ? "text-gray-300" : "text-gray-700"
//                                                 }`}
//                                         >
//                                             Customer Name
//                                         </th>
//                                         <th
//                                             className={`px-4 py-3 text-left text-sm font-semibold ${darkMode ? "text-gray-300" : "text-gray-700"
//                                                 }`}
//                                         >
//                                             Expected Delivery
//                                         </th>
//                                     </tr>
//                                 </thead>
//                                 <tbody>
//                                     {getMappedData().map((row, i) => (
//                                         <tr
//                                             key={i}
//                                             className={`border-b transition-colors duration-200 ${darkMode
//                                                 ? "border-white/5 hover:bg-white/5"
//                                                 : "border-gray-100 hover:bg-white/50"
//                                                 }`}
//                                         >
//                                             <td
//                                                 className={`px-4 py-3 text-sm ${darkMode ? "text-gray-300" : "text-gray-700"
//                                                     }`}
//                                             >
//                                                 <span
//                                                     className={`px-2 py-1 rounded-md ${darkMode ? "bg-white/10" : "bg-gray-100"
//                                                         }`}
//                                                 >
//                                                     {row.orderId}
//                                                 </span>
//                                             </td>
//                                             <td className="px-4 py-3 text-sm">
//                                                 <span
//                                                     className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(
//                                                         row.status
//                                                     )}`}
//                                                 >
//                                                     {row.status}
//                                                 </span>
//                                             </td>
//                                             <td
//                                                 className={`px-4 py-3 text-sm ${darkMode ? "text-gray-300" : "text-gray-700"
//                                                     }`}
//                                             >
//                                                 {row.customerName}
//                                             </td>
//                                             <td
//                                                 className={`px-4 py-3 text-sm ${darkMode ? "text-gray-400" : "text-gray-600"
//                                                     }`}
//                                             >
//                                                 {row.expectedDelivery}
//                                             </td>
//                                         </tr>
//                                     ))}
//                                 </tbody>
//                             </table>
//                         </div>

//                         {getMappedData().length === 0 && (
//                             <div className="text-center py-12 opacity-40">
//                                 <div className="w-20 h-20 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center mb-4 mx-auto">
//                                     <span className="text-4xl">📊</span>
//                                 </div>
//                                 <p
//                                     className={`text-lg ${darkMode ? "text-gray-400" : "text-gray-600"
//                                         }`}
//                                 >
//                                     No data to preview. Upload a file first.
//                                 </p>
//                             </div>
//                         )}
//                     </div>
//                 )}
//             </div>

//             <style jsx global>{`
//         @keyframes float {
//           0%,
//           100% {
//             transform: translateY(0) translateX(0);
//           }
//           50% {
//             transform: translateY(-20px) translateX(20px);
//           }
//         }
//       `}</style>
//         </div>
//     );
// }