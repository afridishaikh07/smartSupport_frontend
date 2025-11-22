export default function DataVolumeModal({ open, onClose, data }) {
    if (!open || !data) return null;
    return (
        <div className="fixed inset-0 z-50">
            <div className="absolute inset-0 bg-black/40" onClick={onClose} />
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-white p-6 rounded shadow w-[560px]">
                <h3 className="text-lg font-semibold">Large Query Warning</h3>
                <p className="mt-2 text-sm">{data.message}</p>

                <div className="mt-4 flex gap-2 justify-end">
                    <button onClick={() => { data.onNarrow?.(); onClose(); }} className="px-3 py-2 border rounded">Narrow Query</button>
                    <button onClick={() => { data.onSummary?.(); onClose(); }} className="px-3 py-2 border rounded">Get Summary</button>
                    <button onClick={() => { data.onContinue?.(); onClose(); }} className="px-3 py-2 bg-sky-600 text-white rounded">Continue</button>
                </div>
            </div>
        </div>
    );
}
