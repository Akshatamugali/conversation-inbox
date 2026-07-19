interface SearchBarProps {
  searchTerm: string;
  onSearchChange: (value: string) => void;
}

const SearchBar = ({ searchTerm, onSearchChange }: SearchBarProps) => {
  return (
    <input
      type="text"
      placeholder="Search by customer, subject or message..."
      value={searchTerm}
      onChange={(e) => onSearchChange(e.target.value)}
     style={{
  width: "100%",
  padding: "12px",
  borderRadius: "8px",
  border: "1px solid #ccc",
  fontSize: "15px",
  outline: "none",
}}
    />
  );
};

export default SearchBar;