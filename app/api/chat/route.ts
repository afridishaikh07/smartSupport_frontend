//! Finally hosted API on huggingface Spaces 
import { NextResponse } from "next/server";
import orders from "./orders.json";

function extractOrderId(str: string) {
    const match = str.match(/\b\d{5}\b/);
    return match ? match[0] : null;
}

async function callHFSpace(message: string) {
    const url = "https://afridi15-customer-intent-classifier.hf.space/gradio_api/call/predict";

    for (let attempt = 1; attempt <= 3; attempt++) {
        try {
            const res = await fetch(url, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ data: [message] })
            });

            if (res.ok) return await res.json();
        } catch { }
        await new Promise(r => setTimeout(r, 1200));
    }
    return null;
}

export async function POST(req: Request) {
    const { message, memory = [] } = await req.json();

    // 1. Intent classification
    const hfResponse = await callHFSpace(message);
    const rawIntent = hfResponse?.data?.[0] || "unknown";

    const intent = rawIntent
        .split("(")[0]
        .trim()
        .replace(/\s+/g, "_")
        .toLowerCase();

    // 2. Order lookup
    const orderId = extractOrderId(message);
    let orderInfo = null;

    if (intent === "track_order" && orderId) {
        orderInfo = (orders as Record<string, any>)[orderId] || null;
    }

    // 3. Memory (limit to last 10 messages)
    const trimmedMemory = memory.slice(-10);

    const historyMessages = trimmedMemory.map((m: any) => ({
        role: m.role,
        content: m.text
    }));

    // 4. LLM payload
    const messages = [
        {
            role: "system",
            content: "You are a helpful customer support chatbot. Use memory to understand context."
        },
        ...historyMessages,

        // Put intent AFTER memory
        {
            role: "system",
            content: `Detected Intent: ${intent}.`
        },

        // Add order info here (if any)
        ...(orderInfo
            ? [{
                role: "system",
                content: `ORDER_DATA: ${JSON.stringify(orderInfo)}`
            }]
            : []),

        // User's newest message LAST
        {
            role: "user",
            content: message
        }
    ];

    // 5. Send to Groq
    const groqRes = await fetch("https://api.groq.com/openai/v1/chat/completions", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${process.env.GROQ_API_KEY}`
        },
        body: JSON.stringify({ model: "llama-3.1-8b-instant", messages })
    });

    const groqData = await groqRes.json();

    const reply = groqData.choices?.[0]?.message?.content ?? "Something went wrong.";

    return NextResponse.json({
        intent,
        orderId,
        orderInfo,
        reply
    });
}




//! Tried with Custom Hosting but failed due to need Paid plan
// import { NextResponse } from "next/server";
// import orders from "./orders.json";

// function extractOrderId(str: string) {
//     const match = str.match(/\b\d{5}\b/);
//     return match ? match[0] : null;
// }

// export async function POST(req: Request) {
//     const { message } = await req.json();

//     // 1. INTENT CLASSIFICATION
//     const backendURL = process.env.NEXT_PUBLIC_BACKEND_URL;

//     const intentRes = await fetch(`${backendURL}/predict`, {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ texts: [message] }),
//     });

//     const intentData = await intentRes.json();
//     const intentId = intentData.preds[0];

//     const id2label: any = {
//         0: "billing",
//         1: "complaint",
//         2: "greeting",
//         3: "order_status",
//         4: "refund",
//         5: "technical_issue",
//     };

//     const intent = id2label[intentId];

//     // 2. DB LOOKUP IF ORDER STATUS
//     const orderId = extractOrderId(message);
//     let orderInfo = null;

//     if (intent === "order_status" && orderId) {
//         // cast orders to a string-indexable record to satisfy TypeScript
//         orderInfo = (orders as Record<string, any>)[orderId] || null;
//     }

//     // 3. GROQ LLM
//     const groqBody: any = {
//         model: "llama-3.1-8b-instant",
//         messages: [
//             {
//                 role: "system",
//                 content: `You are a customer support chatbot. Intent: ${intent}.`
//             },
//             {
//                 role: "user",
//                 content: message
//             }
//         ]
//     };

//     if (orderInfo) {
//         groqBody.messages.push({
//             role: "system",
//             content: `ORDER_DATA: ${JSON.stringify(orderInfo)}`
//         });
//     }

//     const groqRes = await fetch("https://api.groq.com/openai/v1/chat/completions", {
//         method: "POST",
//         headers: {
//             "Content-Type": "application/json",
//             Authorization: `Bearer ${process.env.GROQ_API_KEY}`
//         },
//         body: JSON.stringify(groqBody)
//     });

//     const groqData = await groqRes.json();

//     const reply =
//         groqData.choices?.[0]?.message?.content ??
//         "Sorry, something went wrong.";

//     return NextResponse.json({
//         intent,
//         orderId,
//         orderInfo,
//         reply
//     });
// }


//! WOrking with no DB - Its requuired to run model offline . then only it will work

// import { NextResponse } from "next/server";

// export async function POST(req: { json: () => PromiseLike<{ message: any; }> | { message: any; }; }) {
//     const { message } = await req.json();

//     // 1. Call your FastAPI classifier
//     const intentRes = await fetch("http://127.0.0.1:8000/predict", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ texts: [message] })
//     });

//     const intentData = await intentRes.json();
//     const intentId = intentData.preds[0];

//     // Map IDs to intent names
//     const id2label = {
//         0: "billing",
//         1: "complaint",
//         2: "greeting",
//         3: "order_status",
//         4: "refund",
//         5: "technical_issue"
//     };

//     const intent = id2label[intentId];

//     // 2. Send message + intent to Groq API (LLM)
//     const groqRes = await fetch("https://api.groq.com/openai/v1/chat/completions", {
//         method: "POST",
//         headers: {
//             "Content-Type": "application/json",
//             Authorization: `Bearer ${process.env.GROQ_API_KEY}`
//         },
//         body: JSON.stringify({
//             model: "llama-3.1-8b-instant",
//             messages: [
//                 {
//                     role: "system",
//                     content: `You are a customer support agent. User intent is: ${intent}. Answer accordingly.`
//                 },
//                 {
//                     role: "user",
//                     content: message
//                 }
//             ]
//         })
//     });

//     const groqData = await groqRes.json();
//     const reply = groqData.choices[0].message.content;

//     return NextResponse.json({
//         intent,
//         reply
//     });
// }
