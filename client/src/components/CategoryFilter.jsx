import { CATEGORIES } from '../categories.js';

export default function CategoryFilter({ value, onChange }) {
  return (
    <select aria-label="Filter by category" value={value} onChange={(e) => onChange(e.target.value)}>
      <option value="">All categories</option>
      {CATEGORIES.map((c) => (
        <option key={c.value} value={c.value}>{c.label}</option>
      ))}
    </select>
  );
}
