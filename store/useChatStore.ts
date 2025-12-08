import { create } from "zustand";
import { persist } from "zustand/middleware";

type Message = {
    role: "user" | "assistant";
    text: string;
};

interface ChatState {
    messages: Message[];
    loading: boolean;
    addMessage: (msg: Message) => void;
    setLoading: (state: boolean) => void;
    reset: () => void;
}

export const useChatStore = create<ChatState>()(
    persist(
        (set) => ({
            messages: [],
            loading: false,
            addMessage: (msg) =>
                set((state) => ({ messages: [...state.messages, msg] })),
            setLoading: (state) => set({ loading: state }),
            reset: () => set({ messages: [] }),
        }),
        {
            name: "chat-storage", // saves to localStorage automatically
        }
    )
);
