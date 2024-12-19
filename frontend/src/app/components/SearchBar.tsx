import React, { useState, useEffect } from "react";

interface SearchField {
  label: string;
  value: string; // Cambiado a string
}

interface SearchBarProps {
  fields: SearchField[];
  onSearch: (field: string, query: string) => void;
}

const SearchBar: React.FC<SearchBarProps> = ({ fields, onSearch }) => {
  const [selectedField, setSelectedField] = useState<string>(fields[0].value);
  const [query, setQuery] = useState<string>("");

  useEffect(() => {
    onSearch(selectedField, query);
  }, [selectedField, query, onSearch]);

  return (
    <div className="flex space-x-4 items-center mb-4">
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Buscar..."
        className="px-3 py-2 border rounded-md flex-1"
      />
      <select
        value={selectedField}
        onChange={(e) => setSelectedField(e.target.value)}
        className="px-3 py-2 border rounded-md"
      >
        {fields.map((field) => (
          <option key={field.value} value={field.value}>
            {field.label}
          </option>
        ))}
      </select>
    </div>
  );
};

export default SearchBar;
