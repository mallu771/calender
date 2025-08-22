import React, { useState } from "react";
import { Category } from "../types/task";

type Props = {
  onFilterChange: (filters: Category[]) => void;
};

const categories: Category[] = ["To Do", "In Progress", "Review", "Completed"];

const FilterPanel: React.FC<Props> = ({ onFilterChange }) => {
  const [selected, setSelected] = useState<Category[]>([]);

  const toggle = (cat: Category) => {
    const updated = selected.includes(cat)
      ? selected.filter((c) => c !== cat)
      : [...selected, cat];
    setSelected(updated);
    onFilterChange(updated);
  };

  return (
    <div className="filter-panel">
      <h3>Filters</h3>
      {categories.map((cat) => (
        <label key={cat}>
          <input
            type="checkbox"
            checked={selected.includes(cat)}
            onChange={() => toggle(cat)}
          />
          {cat}
        </label>
      ))}
    </div>
  );
};

export default FilterPanel;
