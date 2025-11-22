"use client";
import Papa from "papaparse";
import { saveMappingToSession } from "../lib/mappingStorage";
import { validateMapping } from "../lib/validation";
import { useState } from "react";

export default function MappingUploadForm({ onUploaded }) {
    const [error, setError] = useState(null);
    const [preview, setPreview] = useState(null);

    function handleFile(e) {
        setError(null);
        const f = e.target.files?.[0];
        if (!f) return;
        const name = f.name.toLowerCase();
        if (!name.endsWith(".csv") && !name.endsWith(".xlsx") && !name.endsWith(".xls")) {
            setError("Unsupported format. Use CSV or Excel (.xlsx).");
            return;
        }

        if (name.endsWith(".csv")) {
            const reader = new FileReader();
            reader.onload = () => {
                const text = reader.result;
                const parsed = Papa.parse(text, { header: true, skipEmptyLines: true });
                if (parsed.errors.length) {
                    setError("CSV parse error.");
                    return;
                }
                const result = parsed.data; // array of objects
                const { valid, message, mapping } = validateMapping(result);
                if (!valid) {
                    setError(message);
                    return;
                }
                saveMappingToSession(mapping);
                setPreview(mapping);
                onUploaded?.(mapping);
            };
            reader.readAsText(f);
        } else {
            // For xlsx: we don't include xlsx parsing for now — show a helpful message.
            setError("XLSX support not implemented in this skeleton. Please upload CSV for now.");
        }
    }

    return (
        <div>
            <label className="block text-sm font-medium mb-2">Upload mapping (CSV)</label>
            <input type="file" accept=".csv, .xlsx, .xls" onChange={handleFile} className="mb-3" />
            {error && <div className="text-sm text-red-600 mb-2">{error}</div>}
            {preview && (
                <div>
                    <div className="text-sm text-gray-600 mb-2">Preview (first 10):</div>
                    <div className="overflow-auto max-h-40 border rounded">
                        <table className="w-full text-sm">
                            <thead className="bg-gray-100">
                                <tr><th className="p-2 text-left">Code</th><th className="p-2 text-left">Name</th></tr>
                            </thead>
                            <tbody>
                                {Object.entries(preview).slice(0, 10).map(([code, name]) => (
                                    <tr key={code}>
                                        <td className="p-2 border-t">{code}</td>
                                        <td className="p-2 border-t">{name}</td>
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
