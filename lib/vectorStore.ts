// lib/vectorStore.ts
import fs from "fs";
import path from "path";
import { mkdirp } from "mkdirp";

export type VectorItem = {
    id: string;
    text: string;
    embedding: number[];
    metadata?: Record<string, any>;
};

const DATA_DIR = path.join(process.cwd(), "data");
const DB_FILE = path.join(DATA_DIR, "vectors.json");

async function ensureDb() {
    await mkdirp(DATA_DIR);
    if (!fs.existsSync(DB_FILE)) {
        fs.writeFileSync(DB_FILE, JSON.stringify({ items: [] }, null, 2));
    }
}

export async function loadAll(): Promise<VectorItem[]> {
    await ensureDb();
    const raw = fs.readFileSync(DB_FILE, "utf-8");
    const parsed = JSON.parse(raw);
    return parsed.items as VectorItem[];
}

export async function saveAll(items: VectorItem[]) {
    await ensureDb();
    fs.writeFileSync(DB_FILE, JSON.stringify({ items }, null, 2));
}

export async function upsert(items: VectorItem[]) {
    await ensureDb();
    const db = await loadAll();
    // simple upsert by id
    const map = new Map(db.map((i) => [i.id, i]));
    for (const it of items) map.set(it.id, it);
    const merged = Array.from(map.values());
    await saveAll(merged);
}

export async function queryByEmbedding(
    qEmbedding: number[],
    topK = 5
): Promise<{ item: VectorItem; score: number }[]> {
    const items = await loadAll();
    function dot(a: number[], b: number[]) {
        let s = 0;
        for (let i = 0; i < a.length; i++) s += a[i] * b[i];
        return s;
    }
    function norm(a: number[]) {
        let s = 0;
        for (let i = 0; i < a.length; i++) s += a[i] * a[i];
        return Math.sqrt(s);
    }

    const qNorm = norm(qEmbedding);
    const scores = items.map((it) => {
        const sc = dot(qEmbedding, it.embedding) / (qNorm * norm(it.embedding) + 1e-8);
        return { item: it, score: sc };
    });

    scores.sort((a, b) => b.score - a.score);
    return scores.slice(0, topK);
}
