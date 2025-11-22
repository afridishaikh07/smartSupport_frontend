// app/api/upload/route.ts
import { NextResponse } from "next/server";
import { PDFParse } from "pdf-parse";

import path from "path";
import { v4 as uuidv4 } from "uuid";
import { embedTexts } from "@/lib/embeddings";
import { upsert } from "@/lib/vectorStore";

type UploadBody = {
    filename?: string;
    fileBase64: string; // required: the PDF as base64 data URL or plain base64
    source?: string; // optional metadata (e.g., "mydoc.pdf")
};

// simple chunker: splits by sentences / approximate length with overlap
function chunkText(text: string, chunkSize = 800, overlap = 100): string[] {
    const chunks: string[] = [];
    let i = 0;
    while (i < text.length) {
        const end = Math.min(i + chunkSize, text.length);
        // try to break at newline or sentence end
        let slice = text.slice(i, end);
        if (end < text.length) {
            // try to extend to nearest sentence end within 50 chars
            const extra = text.slice(end, Math.min(end + 50, text.length));
            const dot = extra.search(/[.?!]\s/);
            if (dot >= 0) slice = text.slice(i, end + dot + 1);
        }
        chunks.push(slice.trim());
        i = i + chunkSize - overlap;
    }
    return chunks.filter((c) => c.length > 10);
}

export async function POST(req: Request) {
    try {
        const json = await req.json();
        const body = json as UploadBody;

        if (!body?.fileBase64) {
            return NextResponse.json({ error: "fileBase64 is required" }, { status: 400 });
        }

        // normalize base64: accept either data:...;base64, or raw base64
        let rawBase64 = body.fileBase64;
        const match = rawBase64.match(/^data:.*;base64,(.*)$/);
        if (match) rawBase64 = match[1];

        const pdfBuffer = Buffer.from(rawBase64, "base64");

        // extract text
        const parser = new PDFParse({ data: pdfBuffer });
        const result = await parser.getText();
        const text = result.text;
        const fullText = (text || "").trim();
        if (!fullText) {
            return NextResponse.json({ error: "No text extracted from PDF" }, { status: 400 });
        }

        // chunk text
        const chunks = chunkText(fullText, 800, 100);

        // embed chunks in batches
        const embeddings = await embedTexts(chunks);

        // prepare vector items
        const items = chunks.map((txt, idx) => ({
            id: uuidv4(),
            text: txt,
            embedding: embeddings[idx],
            metadata: { source: body.source || body.filename || "uploaded_pdf" },
        }));

        // upsert to local vector store
        await upsert(items);

        return NextResponse.json({
            ok: true,
            inserted: items.length,
            message: `Inserted ${items.length} chunks.`,
        });
    } catch (err: any) {
        console.error("Upload API error:", err);
        return NextResponse.json({ error: err.message || "unknown error" }, { status: 500 });
    }
}
