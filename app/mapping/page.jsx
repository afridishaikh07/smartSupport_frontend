"use client";
import MappingUploadForm from "../../components/MappingUploadForm";
import MappingPreviewTable from "../../components/MappingPreviewTable";
import { loadMappingFromSession } from "../../lib/mappingStorage";
import { useEffect, useState } from "react";

export default function MappingPage() {
    const [mapping, setMapping] = useState(null);

    useEffect(() => {
        setMapping(loadMappingFromSession());
    }, []);

    function handleUploaded(mapped) {
        setMapping(mapped);
    }

    return (
        <div className="space-y-6">
            <h2 className="text-xl font-semibold">Mapping Upload</h2>
            <p className="text-sm text-gray-600">
                Upload CSV or Excel (.xlsx) mapping file. Client-side validation only — file never leaves the browser.
            </p>

            <div className="bg-white p-4 rounded shadow">
                <MappingUploadForm onUploaded={handleUploaded} />
            </div>

            <div className="bg-white p-4 rounded shadow">
                <h3 className="font-semibold mb-2">Current Mapping Preview</h3>
                <MappingPreviewTable mapping={mapping} />
            </div>
        </div>
    );
}
