import type { Conversation } from "../types/conversation";

export const conversations: Conversation[] = [
  {
    id: 1,
    customerName: "John Doe",
    email: "john@example.com",
    subject: "Payment Failed",
    message: "My payment failed while placing an order.",
    priority: "High",
    status: "Waiting",
    timestamp: "10:15 AM",
    avatar: "JD",
  },
  {
    id: 2,
    customerName: "Sarah Smith",
    email: "sarah@example.com",
    subject: "Refund Request",
    message: "I would like to request a refund.",
    priority: "Medium",
    status: "Assigned",
    timestamp: "09:40 AM",
    avatar: "SS",
  },
];