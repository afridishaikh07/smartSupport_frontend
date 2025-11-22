import { NextResponse } from "next/server";
import orders from "./orders.json";

function extractOrderId(str: string) {
    const match = str.match(/\b\d{5}\b/);
    return match ? match[0] : null;
}

export async function POST(req: Request) {
    const { message } = await req.json();

    // 1. INTENT CLASSIFICATION
    const backendURL = process.env.NEXT_PUBLIC_BACKEND_URL;

    const intentRes = await fetch(`${backendURL}/predict`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ texts: [message] }),
    });

    const intentData = await intentRes.json();
    const intentId = intentData.preds[0];

    const id2label: any = {
        0: "billing",
        1: "complaint",
        2: "greeting",
        3: "order_status",
        4: "refund",
        5: "technical_issue",
    };

    const intent = id2label[intentId];

    // 2. DB LOOKUP IF ORDER STATUS
    const orderId = extractOrderId(message);
    let orderInfo = null;

    if (intent === "order_status" && orderId) {
        // cast orders to a string-indexable record to satisfy TypeScript
        orderInfo = (orders as Record<string, any>)[orderId] || null;
    }

    // 3. GROQ LLM
    const groqBody: any = {
        model: "llama-3.1-8b-instant",
        messages: [
            {
                role: "system",
                content: `You are a customer support chatbot. Intent: ${intent}.`
            },
            {
                role: "user",
                content: message
            }
        ]
    };

    if (orderInfo) {
        groqBody.messages.push({
            role: "system",
            content: `ORDER_DATA: ${JSON.stringify(orderInfo)}`
        });
    }

    const groqRes = await fetch("https://api.groq.com/openai/v1/chat/completions", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${process.env.GROQ_API_KEY}`
        },
        body: JSON.stringify(groqBody)
    });

    const groqData = await groqRes.json();

    const reply =
        groqData.choices?.[0]?.message?.content ??
        "Sorry, something went wrong.";

    return NextResponse.json({
        intent,
        orderId,
        orderInfo,
        reply
    });
}


// WOrking with no DB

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
