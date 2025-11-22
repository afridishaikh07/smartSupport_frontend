export default function ChatMessage({ message, onOpenExplain }) {
    const { role, type } = message;

    const container = "p-3 rounded-md max-w-[95%]";
    const userStyle = "bg-sky-50 text-sky-900 self-end";
    const botStyle = "bg-gray-50 text-gray-900";

    return (
        <div className={`flex ${role === "user" ? "justify-end" : "justify-start"}`}>
            <div className={`${container} ${role === "user" ? userStyle : botStyle}`}>
                {type === "text" && <div>{message.text}</div>}

                {type === "processing" && <div className="italic text-sm">{message.text}</div>}

                {type === "clarify" && (
                    <div>
                        <div className="mb-2">{message.text}</div>
                        <div className="flex gap-2">
                            <button className="px-2 py-1 border rounded text-sm">Sales</button>
                            <button className="px-2 py-1 border rounded text-sm">Achievement rate</button>
                            <button className="px-2 py-1 border rounded text-sm">Growth</button>
                        </div>
                    </div>
                )}

                {type === "table" && (
                    <div>
                        <div className="font-semibold mb-2">{message.text}</div>
                        <div className="overflow-auto">
                            <table className="min-w-[320px] text-sm">
                                <thead>
                                    <tr>
                                        {message.table.cols.map((c) => <th key={c} className="text-left pr-4">{c}</th>)}
                                    </tr>
                                </thead>
                                <tbody>
                                    {message.table.rows.map((r, i) => (
                                        <tr key={i}>
                                            {r.map((cell, j) => <td key={j} className="pr-4 py-1">{cell}</td>)}
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                        <div className="mt-2">
                            <button onClick={onOpenExplain} className="text-xs underline">Explain</button>
                        </div>
                    </div>
                )}

                {type === "summary" && <div className="text-sm italic">{message.text}</div>}

                {/* small footer */}
                <div className="mt-2 text-[11px] text-gray-500">
                    <span>{role}</span>
                </div>
            </div>
        </div>
    );
}
