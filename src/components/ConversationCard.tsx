import type { Conversation } from "../types/conversation";

interface Props {
  conversation: Conversation;
  onSelect: (conversation: Conversation) => void;
  isSelected: boolean;
}

const priorityColors = {
  High: "#ef4444",
  Medium: "#f59e0b",
  Low: "#22c55e",
};

const statusColors = {
  Waiting: "#f97316",
  Assigned: "#3b82f6",
  Resolved: "#22c55e",
};

const ConversationCard = ({
  conversation,
  onSelect,
  isSelected,
}: Props) => {

  return (
    <div
  onClick={() => onSelect(conversation)}
  onMouseEnter={(e) => {
    e.currentTarget.style.transform = "translateY(-3px)";
    e.currentTarget.style.boxShadow = "0 8px 20px rgba(0,0,0,0.12)";
  }}
  onMouseLeave={(e) => {
    e.currentTarget.style.transform = "translateY(0)";
    e.currentTarget.style.boxShadow = isSelected
      ? "0 4px 12px rgba(37,99,235,0.15)"
      : "0 2px 6px rgba(0,0,0,0.05)";
  }}
  style={{
    background: "#fff",
    borderRadius: "10px",
    padding: "16px",
    marginBottom: "12px",
    cursor: "pointer",
    transition: "all 0.3s ease",
    border: isSelected
      ? "2px solid #2563eb"
      : "1px solid #e5e7eb",
    boxShadow: isSelected
      ? "0 4px 12px rgba(37,99,235,0.15)"
      : "0 2px 6px rgba(0,0,0,0.05)",
  }}
>
      <div
  style={{
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  }}
>
  <h3>{conversation.customerName}</h3>

  <span
    style={{
      background: priorityColors[conversation.priority],
      color: "#fff",
      padding: "4px 10px",
      borderRadius: "20px",
      fontSize: "12px",
      fontWeight: "bold",
    }}
  >
    {conversation.priority}
  </span>
</div>
      <h4>{conversation.subject}</h4>

      <p>{conversation.message}</p>

     <div
  style={{
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: "12px",
  }}
>
  <span
    style={{
      background: statusColors[conversation.status],
      color: "#fff",
      padding: "4px 10px",
      borderRadius: "20px",
      fontSize: "12px",
      fontWeight: "bold",
    }}
  >
    {conversation.status}
  </span>

  <span>{conversation.timestamp}</span>
</div>
    </div>
  );
};

export default ConversationCard;