export default function MappingPreviewTable({ mapping }) {
    if (!mapping || Object.keys(mapping).length === 0) {
        return <div className="text-sm text-gray-600">No mapping loaded.</div>;
    }
    return (
        <div className="overflow-auto max-h-64">
            <table className="w-full text-sm">
                <thead className="bg-gray-100">
                    <tr><th className="p-2 text-left">Code</th><th className="p-2 text-left">Name</th></tr>
                </thead>
                <tbody>
                    {Object.entries(mapping).map(([code, name]) => (
                        <tr key={code}>
                            <td className="p-2 border-t">{code}</td>
                            <td className="p-2 border-t">{name}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
