import type { Conversation } from "../types/conversation";

interface Props {
  conversation: Conversation | null;
  onAssign: () => void;
  onResolve: () => void;
}

const ConversationDetails = ({
  conversation,
  onAssign,
  onResolve,
}: Props) => {
  if (!conversation) {
    return (
      <div
        style={{
          border: "1px solid #ddd",
          borderRadius: "10px",
          padding: "20px",
          background: "#fff",
          minHeight: "300px",
        }}
      >
        <h3>Select a conversation</h3>
        <p>Click on any conversation to view its details.</p>
      </div>
    );
  }

  return (
    <div
      style={{
        border: "1px solid #ddd",
        borderRadius: "10px",
        padding: "20px",
        background: "#fff",
      }}
    >
      <h2>{conversation.customerName}</h2>

      <p><strong>Email:</strong> {conversation.email}</p>
      <p><strong>Subject:</strong> {conversation.subject}</p>
      <p><strong>Message:</strong> {conversation.message}</p>
      <p><strong>Priority:</strong> {conversation.priority}</p>
      <p><strong>Status:</strong> {conversation.status}</p>
      <p><strong>Time:</strong> {conversation.timestamp}</p>

    <div
  style={{
    display: "flex",
    gap: "12px",
    marginTop: "20px",
  }}
>
  <button
    onClick={onAssign}
    disabled={
      conversation.status === "Assigned" ||
      conversation.status === "Resolved"
    }
    style={{
      padding: "10px 18px",
      background: "#2563eb",
      color: "#fff",
      border: "none",
      borderRadius: "8px",
      cursor:
        conversation.status === "Assigned" ||
        conversation.status === "Resolved"
          ? "not-allowed"
          : "pointer",
      opacity:
        conversation.status === "Assigned" ||
        conversation.status === "Resolved"
          ? 0.6
          : 1,
    }}
  >
    Assign
  </button>

  <button
    onClick={onResolve}
    disabled={conversation.status === "Resolved"}
    style={{
      padding: "10px 18px",
      background: "#22c55e",
      color: "#fff",
      border: "none",
      borderRadius: "8px",
      cursor:
        conversation.status === "Resolved"
          ? "not-allowed"
          : "pointer",
      opacity:
        conversation.status === "Resolved"
          ? 0.6
          : 1,
    }}
  >
    Resolve
  </button>
</div>
    </div>
  );
};

export default ConversationDetails;