import ConversationCard from "./ConversationCard";
import type { Conversation } from "../types/conversation";

interface Props {
  conversations: Conversation[];
  searchTerm: string;
  priority: string;
  status: string;
  selectedConversation: Conversation | null;
  onSelect: (conversation: Conversation) => void;
}

const ConversationList = ({
  conversations,
  searchTerm,
  priority,
  status,
  selectedConversation,
  onSelect,
}: Props) => {
  const filteredConversations = conversations.filter((conversation) => {
    const search = searchTerm.toLowerCase();

    const matchesSearch =
      conversation.customerName.toLowerCase().includes(search) ||
      conversation.subject.toLowerCase().includes(search) ||
      conversation.message.toLowerCase().includes(search);

    const matchesPriority =
      priority === "All" || conversation.priority === priority;

    const matchesStatus =
      status === "All" || conversation.status === status;

    return matchesSearch && matchesPriority && matchesStatus;
  });

  if (filteredConversations.length === 0) {
    return (
      <div
        style={{
          background: "#fff",
          padding: "20px",
          borderRadius: "10px",
          border: "1px solid #ddd",
          textAlign: "center",
        }}
      >
    <div style={{ textAlign: "center" }}>
  <h2>📭</h2>
  <h3>No conversations found</h3>
  <p>Try changing your search or filters.</p>
</div>
      </div>
    );
  }

  return (
    <div>
      {filteredConversations.map((conversation) => (
        <ConversationCard
          key={conversation.id}
          conversation={conversation}
          onSelect={onSelect}
          isSelected={selectedConversation?.id === conversation.id}
        />
      ))}
    </div>
  );
};

export default ConversationList;