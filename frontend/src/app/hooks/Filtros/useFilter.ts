import { useEffect, useState } from "react";

export default function useFilter<T>(
  data: T[] | undefined,
  initialField: keyof T | string,
  relatedFields?: { [key: string]: (item: T) => string }
) {
  const [filteredData, setFilteredData] = useState<T[]>(data || []);
  const [searchField, setSearchField] = useState<keyof T | string>(
    initialField
  );
  const [query, setQuery] = useState<string>("");

  useEffect(() => {
    const filtered = (data || []).filter((item) => {
      if (relatedFields) {
        for (const key in relatedFields) {
          const fieldValue = relatedFields[key](item);
          if (fieldValue.toLowerCase().includes(query.toLowerCase())) {
            return true;
          }
        }
      }
      const fieldValue = item[searchField as keyof T] as unknown as string;
      return fieldValue
        ? fieldValue.toString().toLowerCase().includes(query.toLowerCase())
        : false;
    });
    setFilteredData(filtered);
  }, [data, searchField, query, relatedFields]);

  return {
    filteredData,
    searchField,
    setSearchField,
    setQuery,
  };
}
