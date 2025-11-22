export default function ExplainabilityDrawer({ open, onClose, trace }) {
    if (!open) return null;
    return (
        <div className="fixed inset-0 z-40">
            <div className="absolute inset-0 bg-black/40" onClick={onClose} />
            <aside className="absolute right-0 top-0 h-full w-[380px] bg-white shadow-lg p-4 overflow-auto">
                <div className="flex items-center justify-between">
                    <h3 className="font-semibold">Explainability</h3>
                    <button onClick={onClose} className="text-sm text-gray-600">Close</button>
                </div>

                {!trace && <div className="mt-4 text-sm text-gray-600">No trace available.</div>}

                {trace && (
                    <div className="mt-4 space-y-3 text-sm">
                        <div>
                            <strong>Citations:</strong>
                            <ul className="list-disc ml-5">
                                {trace.citations?.map((c, i) => <li key={i}>{c}</li>)}
                            </ul>
                        </div>

                        <div>
                            <strong>Rationale:</strong>
                            <p>{trace.rationale}</p>
                        </div>

                        <div>
                            <strong>Data provenance:</strong>
                            <p className="text-xs text-gray-600">Source: Redshift / S3 (example)</p>
                        </div>

                        <div>
                            <strong>Uncertainty:</strong>
                            <p className="text-xs text-gray-600">Confidence bands and missing evidence flags not shown in this demo.</p>
                        </div>
                    </div>
                )}
            </aside>
        </div>
    );
}
