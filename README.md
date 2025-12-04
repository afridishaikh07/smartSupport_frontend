# 🤖 Customer Support AI – Intent Classification + LLM Chatbot

A full-stack AI-powered customer support assistant built with **Next.js**,  
**HuggingFace Spaces (Intent Classifier)**, and **Groq LLaMA-3 LLM**.

The chatbot understands user intent, remembers conversation context (short-term memory),  
fetches order details, and generates natural responses.

---

## 🔗 Live Demo

Try the live deployed version here:

👉 **https://smart-support-frontend-82t4.vercel.app/**

No setup needed — open and start chatting with the AI assistant.


## ⭐ Features

### 🔍 Intent Classification  
Powered by a custom fine-tuned model deployed on **HuggingFace Spaces**.  
Detects intents such as:

- `billing`
- `complaint`
- `greeting`
- `order_status`
- `refund`
- `technical_issue`

### 🧠 Short-Term Memory  
- Remembers the last **10 messages**  
- Memory resets on page reload (client-side only)  
- Allows multi-turn conversations

### 🤝 Groq LLM Integration  
Uses **LLaMA-3.1-8B-Instant** to generate final responses.  
Order details & intent are injected for accurate answers.

### 📦 Order Lookup  
Reads mock database from `orders.json` and returns:

- order status  
- last location  
- expected delivery  
- customer name  

### 🎨 Clean Chat UI  
Built with **Next.js + TailwindCSS** for fast, modern interface.

---

## 🏗 Architecture Overview

    User Message
            │
            ▼
    Next.js Frontend (page.tsx)
            UI
    Local memory storage
            │
            ▼
    Next.js API Route (/api/chat)
    Calls HF Space for intent
    Extracts orderId from message
    Loads memory
    Builds LLM prompt
            │
            ▼
    Groq LLaMA-3 API
    Generates final reply
            │
            ▼
    Frontend
    Displays assistant message


---

## 📁 Project Structure

root
  ├── app/
  │ ├── api/
  │ │ └── chat/route.ts # Main backend logic
  │ └── page.tsx # Chat UI & memory
  │
  ├── orders.json # Mock database
  ├── public/
  │ └── model/ # (Optional ONNX local model)
  │
  └── README.md


---

## 🚀 Getting Started

### 1️⃣ Install Dependencies
```bash
npm install

2️⃣ Environment Variables

Create .env.local:

GROQ_API_KEY=your_groq_api_key_here
HF_SPACE_URL=https://afridi15-customer-intent-classifier.hf.space

3️⃣ Start Development Server

npm run dev

Visit the app:

http://localhost:3000

🧠 Memory System

The chatbot keeps a sliding window of the last 10 messages:

const trimmedMemory = memory.slice(-10);

This memory is sent to the LLM on every request:

...historyMessages,
{
  role: "system",
  content: `Detected Intent: ${intent}.`
},
{
  role: "user",
  content: message
}

Why short-term memory?

    Feels like ChatGPT

    Reduces LLM token usage

    Avoids storing personal data

    Perfect for customer support workflows

🔌 API Reference
Endpoint: /api/chat
Request Body

{
  "message": "Track my order 12345",
  "memory": [
    { "role": "user", "text": "Hi" },
    { "role": "assistant", "text": "Hello! How can I help you?" }
  ]
}

Response

{
  "intent": "track_order",
  "orderId": "12345",
  "orderInfo": {
    "status": "Shipped",
    "expected_delivery": "2024-11-28"
  },
  "reply": "Your order 12345 is currently shipped..."
}

🧪 Example Intents to Try

    “Where is my order?”

    “Track order 12345”

    “I want a refund”

    “I have a complaint”

    “Change my shipping address”

    “Help with payment issue”

🛠 Future Enhancements

    🔥 Persistent memory using localStorage or sessionStorage

    🔥 RAG support (vector database)

    🔥 Admin dashboard for logs

    🔥 Multi-language support

    🔥 Voice input / TTS
