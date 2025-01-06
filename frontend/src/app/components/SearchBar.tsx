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
    <div className="flex flex-col sm:flex-row items-center sm:space-x-4 space-y-4 sm:space-y-0 mb-6">
      {/* Input de búsqueda */}
      <div className="relative flex-1">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Buscar..."
          className="w-full px-4 py-2 border rounded-md shadow-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none focus:border-indigo-500 text-gray-700 border-gray-400"
        />
        <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400">
          🔍 {/* Icono decorativo de búsqueda */}
        </div>
      </div>

      {/* Selector de campos */}
      <div className="relative">
        <select
          value={selectedField}
          onChange={(e) => setSelectedField(e.target.value)}
          className="px-4 py-2 border rounded-md shadow-sm bg-white focus:ring-2 focus:ring-indigo-500 focus:outline-none focus:border-indigo-500 text-gray-700"
        >
          {fields.map((field) => (
            <option key={field.value} value={field.value}>
              {field.label}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
};

export default SearchBar;
