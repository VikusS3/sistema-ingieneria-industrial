import { useEffect, useState } from "react";

export default function useFilter<T>(
  data: T[],
  initialField: keyof T | string
) {
  const [filteredData, setFilteredData] = useState<T[]>(data);
  const [searchField, setSearchField] = useState<keyof T | string>(
    initialField
  );
  const [query, setQuery] = useState<string>("");

  useEffect(() => {
    const filtered = data.filter((item) => {
      const fieldValue = item[searchField as keyof T];
      return fieldValue
        ? fieldValue.toString().toLowerCase().includes(query.toLowerCase())
        : false;
    });
    setFilteredData(filtered);
  }, [data, searchField, query]);

  return {
    filteredData,
    searchField,
    setSearchField,
    setQuery,
  };
}
