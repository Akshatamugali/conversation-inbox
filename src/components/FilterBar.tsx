interface Props {
  priority: string;
  status: string;
  onPriorityChange: (value: string) => void;
  onStatusChange: (value: string) => void;
}

const FilterBar = ({
  priority,
  status,
  onPriorityChange,
  onStatusChange,
}: Props) => {
  return (
    <div
      style={{
        display: "flex",
        gap: "15px",
        margin: "20px 0",
      }}
    >
      <select
        value={priority}
        onChange={(e) => onPriorityChange(e.target.value)}
        style={{
          padding: "10px",
          borderRadius: "8px",
          width: "180px",
        }}
      >
        <option value="All">All Priorities</option>
        <option value="High">High</option>
        <option value="Medium">Medium</option>
        <option value="Low">Low</option>
      </select>

      <select
        value={status}
        onChange={(e) => onStatusChange(e.target.value)}
        style={{
          padding: "10px",
          borderRadius: "8px",
          width: "180px",
        }}
      >
        <option value="All">All Status</option>
        <option value="Waiting">Waiting</option>
        <option value="Assigned">Assigned</option>
        <option value="Resolved">Resolved</option>
      </select>
    </div>
  );
};

export default FilterBar;