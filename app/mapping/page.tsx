"use client";

import { useState } from "react";
import * as XLSX from "xlsx";
import Link from "next/link";

export default function MappingPage() {
    const [rawData, setRawData] = useState<any[]>([]);
    const [columns, setColumns] = useState<string[]>([]);
    const [mapping, setMapping] = useState({
        orderId: "",
        status: "",
        customerName: "",
        expectedDelivery: "",
    });

    const [saved, setSaved] = useState(false);

    function handleFileUpload(e: any) {
        const file = e.target.files?.[0];
        if (!file) return;

        const reader = new FileReader();

        reader.onload = (evt: any) => {
            const bstr = evt.target.result;
            const workbook = XLSX.read(bstr, { type: "binary" });

            const sheetName = workbook.SheetNames[0];
            const sheet = workbook.Sheets[sheetName];

            const json = XLSX.utils.sheet_to_json(sheet);
            setRawData(json);

            if (json.length > 0) {
                setColumns(Object.keys(json[0] as object));
            }
        };

        reader.readAsBinaryString(file);
    }

    function saveMapping() {
        const mapped = rawData.map((row) => ({
            orderId: row[mapping.orderId] || "",
            status: row[mapping.status] || "",
            customerName: row[mapping.customerName] || "",
            expectedDelivery: row[mapping.expectedDelivery] || "",
        }));

        localStorage.setItem("orders_db", JSON.stringify(mapped));
        localStorage.setItem("orders_mapping", JSON.stringify(mapping));

        setSaved(true);
    }

    return (
        <div className="max-w-3xl mx-auto p-6">
            <h1 className="text-3xl font-bold mb-4 text-center">📊 Upload & Map Order Data</h1>

            <div className="bg-white p-5 rounded-xl shadow">
                <input
                    type="file"
                    accept=".xlsx,.xls"
                    onChange={handleFileUpload}
                    className="mb-4"
                />

                {columns.length > 0 && (
                    <>
                        <h2 className="font-semibold my-2">Map Excel Columns</h2>

                        <div className="grid grid-cols-2 gap-4">
                            {Object.keys(mapping).map((key) => (
                                <div key={key}>
                                    <label className="block text-sm font-medium mb-1 capitalize">
                                        {key}
                                    </label>
                                    <select
                                        value={mapping[key as keyof typeof mapping]}
                                        onChange={(e) =>
                                            setMapping({ ...mapping, [key]: e.target.value })
                                        }
                                        className="border p-2 rounded w-full"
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
                            className="mt-5 bg-blue-600 text-white px-4 py-2 rounded-lg"
                        >
                            Save Mapping
                        </button>

                        {saved && (
                            <p className="text-green-600 mt-3 font-semibold">
                                ✅ Mapping Saved! Data Loaded Successfully.
                            </p>
                        )}
                    </>
                )}

                <Link href="/" className="block mt-6 text-blue-600 underline text-center">
                    ← Back to Chat
                </Link>
            </div>
        </div>
    );
}
