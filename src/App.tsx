import { useState } from "react";
import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import FilterBar from "./components/FilterBar";
import ConversationList from "./components/ConversationList";
import ConversationDetails from "./components/ConversationDetails";
import { conversations as initialConversations } from "./data/conversations";
import type { Conversation } from "./types/conversation";

function App() {
  const [searchTerm, setSearchTerm] = useState("");
  const [priority, setPriority] = useState("All");
  const [status, setStatus] = useState("All");

  const [conversations, setConversations] =
    useState<Conversation[]>(initialConversations);

  const [selectedConversation, setSelectedConversation] =
    useState<Conversation | null>(null);

  const updateStatus = (status: "Assigned" | "Resolved") => {
    if (!selectedConversation) return;

    const updated = conversations.map((c) =>
      c.id === selectedConversation.id ? { ...c, status } : c
    );

    setConversations(updated);

    const current = updated.find(
      (c) => c.id === selectedConversation.id
    );

    setSelectedConversation(current || null);
  };

  return (
    <>
      <Header />

      <main
        style={{
          maxWidth: "1200px",
          margin: "30px auto",
          padding: "20px",
        }}
      >
        <h2>Conversation Inbox</h2>

        <SearchBar
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
        />

        <FilterBar
  priority={priority}
  status={status}
  onPriorityChange={setPriority}
  onStatusChange={setStatus}
/>

        <div
  style={{
    display: "grid",
    gridTemplateColumns:
      window.innerWidth < 768 ? "1fr" : "1fr 1fr",
    gap: "20px",
    marginTop: "20px",
  }}
>
         <ConversationList
  conversations={conversations}
  searchTerm={searchTerm}
  priority={priority}
  status={status}
  selectedConversation={selectedConversation}
  onSelect={setSelectedConversation}
/>

          <ConversationDetails
            conversation={selectedConversation}
            onAssign={() => updateStatus("Assigned")}
            onResolve={() => updateStatus("Resolved")}
          />
        </div>
      </main>
    </>
  );
}

export default App;