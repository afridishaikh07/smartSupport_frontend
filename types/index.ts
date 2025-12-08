export interface Message {
    role: "user" | "assistant";
    text: string;
}

export interface Order {
    orderId: string;
    status: string;
    customerName: string;
    expectedDelivery: string;
}

export interface ColumnMapping {
    orderId: string;
    status: string;
    customerName: string;
    expectedDelivery: string;
}

export interface NavigationItem {
    id: string;
    name: string;
    icon: string;
    href: string;
}