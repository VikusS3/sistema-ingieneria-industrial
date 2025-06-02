"use client";
import { TableSustentacionesUser } from "@/src/app/components/sustentaciones/TableSustentacionesUser";
import SearchBar from "@/src/app/components/ui/SearchBar";
import SkeletonSustentaciones from "@/src/app/components/skeletons/SkeletonSustentaciones";
import { searchFieldsSustentaciones } from "@/src/app/constants/searchFields";
import { useSustentaciones } from "@/src/app/hooks/Sustentaciones/useSustentaciones";
import useFilter from "@/src/app/hooks/Filtros/useFilter";
import { RefreshCcw } from "lucide-react";

export default function SustentacionListUser() {
  const { sustentaciones, loading, refetchSustentaciones } =
    useSustentaciones();

  const { setSearchField, setQuery, filteredData } = useFilter(
    sustentaciones,
    "nombre"
  );

  if (loading) {
    return <SkeletonSustentaciones />;
  }

  const handleRefresh = () => {
    refetchSustentaciones();
  };

  return (
    <div className="p-6 bg-white rounded-lg shadow-md">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">
        Lista de Sustentaciones
      </h2>

      <div className="mb-4">
        <SearchBar
          fields={searchFieldsSustentaciones}
          onSearch={(field, searchQuery) => {
            setSearchField(field);
            setQuery(searchQuery);
          }}
        />
      </div>

      <div className=" mb-4  ">
        <button
          onClick={handleRefresh}
          className="flex items-center px-4 py-2 gap-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition duration-200"
        >
          <RefreshCcw />
        </button>
      </div>

      <TableSustentacionesUser sustentaciones={filteredData} />
    </div>
  );
}
