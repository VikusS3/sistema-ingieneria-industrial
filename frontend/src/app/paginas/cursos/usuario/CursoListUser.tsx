"use client";
import CursosTableUser from "@/src/app/components/cursos/TableCursosUser";
import SearchBar from "@/src/app/components/ui/SearchBar";
import SkeletonCursos from "@/src/app/components/skeletons/SkeletonCursos";
import { relatedFieldsCursos } from "@/src/app/constants/relatedFields";
import { searchFieldsCursos } from "@/src/app/constants/searchFields";
import { useCursosForUser } from "@/src/app/hooks/Cursos/useCursos";
import useFilter from "@/src/app/hooks/Filtros/useFilter";
import { RefreshCcw } from "lucide-react";
import { useState } from "react";

interface CursosListProps {
  shouldRefresh: boolean;
  onCursoChange: (id?: number) => void;
}

export default function CursoListUser({ shouldRefresh }: CursosListProps) {
  const [refreshKey, setRefreshKey] = useState(0);
  const { cursosForUser, loading } = useCursosForUser(
    refreshKey > 0 || shouldRefresh
  );
  const { filteredData, setSearchField, setQuery } = useFilter(
    cursosForUser,
    "nombre",
    relatedFieldsCursos
  );

  const handleRefresh = () => {
    setRefreshKey((prev) => prev + 1);
  };

  if (loading) {
    return <SkeletonCursos />;
  }
  return (
    <div className="p-6 bg-white rounded-lg shadow-md">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Lista de Cursos</h2>

      <div className="mb-4">
        <SearchBar
          fields={searchFieldsCursos}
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

      <CursosTableUser cursos={filteredData} />
    </div>
  );
}
