//! Finally hosted API on huggingface Spaces using Gradio Client
import { NextResponse } from "next/server";
import { classifyIntent } from "@/lib/classifier";

function extractOrderId(text: string) {
    const match = text.match(/\b\d{5,10}\b/);
    return match ? match[0] : null;
}

export async function POST(req: Request) {
    const { message, memory = [], orders_db = [] } = await req.json();
    console.log("🔥 User message:", message);

    // ---------------------------
    // 1️⃣ INTENT CLASSIFICATION
    // ---------------------------
    const intent = await classifyIntent(message);
    console.log("🎯 Intent:", intent);

    // ---------------------------
    // 2️⃣ ORDER LOOKUP
    // ---------------------------
    const orderId = extractOrderId(message);
    let orderInfo = null;
    if (intent === "order_status" && orderId) {
        orderInfo =
            orders_db.find(
                (o: any) =>
                    String(o.orderId).trim().toLowerCase() === orderId.toLowerCase()
            ) || null;
    }
    console.log("📦 Order Info:", orderInfo);

    // ---------------------------
    // 3️⃣ MEMORY (last 10 lines)
    // ---------------------------
    const history = memory
        .filter((m: any) => m?.text && typeof m.text === "string") // ensure valid
        .slice(-10)
        .map((m: any) => ({
            role: m.role,
            content: m.text.trim(),
        }));

    // ---------------------------
    // 4️⃣ BUILD LLM PAYLOAD
    // ---------------------------
    const messages = [
        {
            role: "system",
            content:
                `You are a friendly customer support chatbot.Guidelines: 
            - Always answer in simple, short, customer 
            - friendly sentences. 
            - Never show raw JSON, keys, internal fields, or ORDER_DATA as- is. 
            - When ORDER_DATA is provided, summarize it naturally. 
            - Focus only on information a customer expects(status, expected delivery, etc.) 
            - Do NOT ask the customer for extra details if you already have ORDER_DATA. 
            - If some fields are missing, politely say the system does not have that information.`
        },
        ...history,
        {
            role: "system",
            content: `Detected Intent: ${intent}`,
        },
        ...(orderInfo
            ? [
                {
                    role: "system",
                    content: `ORDER_DATA: ${JSON.stringify(orderInfo)}`,
                },
            ]
            : []),
        {
            role: "user",
            content: message,
        },
    ];

    // ---------------------------
    // 5️⃣ GROQ COMPLETION
    // ---------------------------
    const groqRes = await fetch(
        "https://api.groq.com/openai/v1/chat/completions",
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
            },
            body: JSON.stringify({
                model: "llama-3.1-8b-instant",
                messages,
            }),
        }
    );

    const groqData = await groqRes.json();
    // console.log("🤖 Groq Response:", groqData);
    const reply = groqData?.choices?.[0]?.message?.content || "Error generating reply.";

    return NextResponse.json({
        intent,
        orderId,
        orderInfo,
        reply,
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
