export default function SearchBar({ value, onChange }) {
  return (
    <input
      type="search"
      placeholder="Search by title..."
      aria-label="Search resources by title"
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
  );
}
