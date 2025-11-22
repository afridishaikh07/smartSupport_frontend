// lib/embeddings.ts
import OpenAI from "openai";

const client = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
});

export async function embedText(text: string): Promise<number[]> {
    // model name can be changed; keep small for cost during dev
    const model = "text-embedding-3-small";

    const resp = await client.embeddings.create({
        model,
        input: text,
    });

    // resp.data is an array — we ask for one input so take first
    const embedding = resp.data[0].embedding as number[];
    return embedding;
}

// Batch embed helper (rate-limit friendly)
export async function embedTexts(texts: string[]): Promise<number[][]> {
    // The OpenAI embeddings endpoint accepts a list of inputs in one call,
    // but libraries differ. We'll call in batches to be safe.
    const batchSize = 16;
    const out: number[][] = [];

    for (let i = 0; i < texts.length; i += batchSize) {
        const batch = texts.slice(i, i + batchSize);
        const resp = await client.embeddings.create({
            model: "text-embedding-3-small",
            input: batch,
        });
        for (const d of resp.data) {
            out.push(d.embedding as number[]);
        }
    }
    return out;
}
