import { useEffect, useState } from "react";

export default function useFilterMat<T>(
  data: T[] | undefined,
  initialField: keyof T | string,
  relatedFields?: { [key: string]: (item: T) => string }
) {
  const [filteredData, setFilteredData] = useState<T[]>([]);
  const [searchField, setSearchField] = useState<keyof T | string>(
    initialField
  );
  const [query, setQuery] = useState<string>("");

  useEffect(() => {
    if (!data || !Array.isArray(data)) {
      setFilteredData([]);
      return;
    }

    // Solo actualizar si el contenido de los datos realmente cambia
    const filtered = data.filter((item) => {
      if (relatedFields) {
        for (const key in relatedFields) {
          const fieldValue = relatedFields[key](item);
          if (fieldValue?.toLowerCase().includes(query.toLowerCase())) {
            return true;
          }
        }
      }

      const rawValue = item[searchField as keyof T];
      const fieldValue =
        typeof rawValue === "string" ? rawValue : rawValue?.toString?.();
      return fieldValue?.toLowerCase().includes(query.toLowerCase());
    });

    // Verificamos si realmente hubo un cambio antes de actualizar el estado
    if (
      filtered.length !== filteredData.length ||
      filtered.some((item, i) => item !== filteredData[i])
    ) {
      setFilteredData(filtered);
    }
  }, [data, searchField, query, relatedFields, filteredData]); // Asegúrate de que 'data' no esté cambiando sin control

  return {
    filteredData,
    searchField,
    setSearchField,
    setQuery,
  };
}
