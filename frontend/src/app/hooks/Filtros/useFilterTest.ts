import { useEffect, useState } from "react";

export default function useFilterTest<T>(
  data: T[] | undefined,
  initialField: keyof T | string,
  relatedFields?: { [key: string]: (item: T) => string }
) {
  const [searchField, setSearchField] = useState<keyof T | string>(
    initialField
  );
  const [query, setQuery] = useState<string>("");
  const [filteredData, setFilteredData] = useState<T[]>([]);

  useEffect(() => {
    if (!data || !Array.isArray(data)) {
      setFilteredData([]);
      return;
    }

    const normalizedQuery = query.trim().toLowerCase();
    const queryWords = normalizedQuery.split(/\s+/);

    const filtered = data.filter((item) => {
      // Obtén el valor del campo, usando relatedFields si está definido
      const getValue = (): string => {
        if (relatedFields && relatedFields[searchField as string]) {
          return relatedFields[searchField as string](item).toLowerCase();
        }

        const rawValue = item[searchField as keyof T];
        return typeof rawValue === "string"
          ? rawValue.toLowerCase()
          : rawValue?.toString()?.toLowerCase() || "";
      };

      const fieldValue = getValue();

      // Compara que todas las palabras del query estén contenidas en el campo
      return queryWords.every((word) => fieldValue.includes(word));
    });

    setFilteredData(filtered);
  }, [data, query, searchField, relatedFields]);

  return {
    filteredData,
    setSearchField,
    setQuery,
    searchField,
    query,
  };
}
