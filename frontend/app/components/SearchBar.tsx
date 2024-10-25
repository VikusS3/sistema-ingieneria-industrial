// components/SearchBar.tsx
import React, { useState, useEffect } from "react";

interface SearchBarProps {
  // Opciones para seleccionar el campo de búsqueda
  fields: { label: string; value: string }[];

  // Función para realizar la búsqueda
  onSearch: (field: string, query: string) => void;
}

const SearchBar: React.FC<SearchBarProps> = ({ fields, onSearch }) => {
  const [selectedField, setSelectedField] = useState(fields[0].value);
  const [query, setQuery] = useState("");

  // Llamar al onSearch cada vez que cambia el campo o el término de búsqueda
  useEffect(() => {
    onSearch(selectedField, query);
  }, [selectedField, query, onSearch]);

  return (
    <div className="flex space-x-4 items-center mb-4">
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
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Buscar..."
        className="px-3 py-2 border rounded-md flex-1"
      />
    </div>
  );
};

export default SearchBar;
