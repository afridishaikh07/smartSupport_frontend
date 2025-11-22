"use client";
import { useState } from "react";

export default function ChatInput({ onSend }) {
    const [value, setValue] = useState("");

    function submit(e) {
        e?.preventDefault();
        if (!value.trim()) return;
        onSend(value.trim());
        setValue("");
    }

    return (
        <form onSubmit={submit} className="flex gap-2">
            <input
                value={value}
                onChange={(e) => setValue(e.target.value)}
                placeholder="Ask a business question, e.g. 'Show lipitor sales last quarter'"
                className="flex-1 border rounded px-3 py-2 focus:outline-sky-400"
            />
            <button type="submit" className="px-4 py-2 bg-sky-600 text-white rounded">Send</button>
        </form>
    );
}
