export default function GuardrailModal({ open, onClose, data }) {
    if (!open || !data) return null;
    return (
        <div className="fixed inset-0 z-50">
            <div className="absolute inset-0 bg-black/40" onClick={onClose} />
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-white p-6 rounded shadow w-[520px]">
                <h3 className="text-lg font-semibold">Guardrail Warning</h3>
                <p className="mt-2 text-sm">{data.message || "Guardrail triggered."}</p>
                <div className="mt-4 flex gap-2 justify-end">
                    <button onClick={onClose} className="px-3 py-2 border rounded">Cancel</button>
                    <button onClick={() => { data?.onConfirm?.(); onClose(); }} className="px-3 py-2 bg-sky-600 text-white rounded">Continue</button>
                </div>
            </div>
        </div>
    );
}
