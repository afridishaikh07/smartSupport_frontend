import { Client } from "@gradio/client";

const LABEL_MAP: Record<string, string> = {
    LABEL_0: "billing",
    LABEL_1: "complaint",
    LABEL_2: "greeting",
    LABEL_3: "order_status",
    LABEL_4: "refund",
    LABEL_5: "technical_issue",
};

export async function classifyIntent(message: string): Promise<string> {
    try {
        const client = await Client.connect("afridi15/customer_intent_classifier");
        const result: any = await client.predict("/predict", {
            text: message,
        });
        console.log("🎯 API repsponse:", result);
        const label = result.data?.[0]?.label || null;
        if (!label) return "unknown";
        return LABEL_MAP[label] || "unknown";
    } catch (err) {
        console.log("HF classifier error:", err);
        return "unknown";
    }
}
