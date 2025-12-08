import { create } from "zustand";
import { persist } from "zustand/middleware";

// Define the new mapping fields
export type ColumnMapping = {
    orderId: string;
    customerName: string;
    email: string;
    phone: string;
    status: string;
    expectedDelivery: string;
    orderDate: string;
    paymentStatus: string;
    billingRef: string;
    complaintType: string;
    issueNotes: string;
    refundStatus: string;
    lastUpdated: string;
};

// For the stored order data
export type Order = {
    [key: string]: string | number | null;
};

interface OrderStore {
    orders: Order[];
    mapping: ColumnMapping;
    orderCount: number;
    setOrders: (orders: Order[]) => void;
    setMapping: (mapping: ColumnMapping) => void;
    updateOrderCount: () => void;
    resetMapping: () => void;
}

export const useOrderStore = create<OrderStore>()(
    persist(
        (set, get) => ({
            orders: [],

            // NEW full mapping structure
            mapping: {
                orderId: "",
                customerName: "",
                email: "",
                phone: "",
                status: "",
                expectedDelivery: "",
                orderDate: "",
                paymentStatus: "",
                billingRef: "",
                complaintType: "",
                issueNotes: "",
                refundStatus: "",
                lastUpdated: "",
            },

            orderCount: 0,

            setOrders: (orders) =>
                set({
                    orders,
                    orderCount: orders.length,
                }),

            setMapping: (mapping) => set({ mapping }),

            updateOrderCount: () => {
                const orders = get().orders;
                set({ orderCount: orders.length });
            },

            resetMapping: () =>
                set({
                    mapping: {
                        orderId: "",
                        customerName: "",
                        email: "",
                        phone: "",
                        status: "",
                        expectedDelivery: "",
                        orderDate: "",
                        paymentStatus: "",
                        billingRef: "",
                        complaintType: "",
                        issueNotes: "",
                        refundStatus: "",
                        lastUpdated: "",
                    },
                }),
        }),
        {
            name: "order-storage",
        }
    )
);
