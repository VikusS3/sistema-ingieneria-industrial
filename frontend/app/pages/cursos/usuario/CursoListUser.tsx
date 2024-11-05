"use client";
import CursosTableUser from "@/app/components/cursos/TableCursosUser";
import SearchBar from "@/app/components/SearchBar";
import SkeletonCursos from "@/app/components/skeletons/SkeletonCursos";
import { relatedFieldsCursos } from "@/app/constants/relatedFields";
import { searchFieldsCursos } from "@/app/constants/searchFields";
import { useCursos } from "@/app/hooks/Cursos/useCursos";
import useFilter from "@/app/hooks/Filtros/useFilter";
import { RefreshCcw } from "lucide-react";
import { useState } from "react";

interface CursosListProps {
  shouldRefresh: boolean;
  onCursoChange: (id?: number) => void;
}

export default function CursoListUser({
  shouldRefresh,
  onCursoChange,
}: CursosListProps) {
  const [refreshKey, setRefreshKey] = useState(0);
  const { cursos, loading, currentPage, handlePageChange, totalPages } =
    useCursos(refreshKey > 0 || shouldRefresh, onCursoChange);
  const { filteredData, setSearchField, setQuery } = useFilter(
    cursos,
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
          Actualizar
        </button>
      </div>

      <CursosTableUser
        cursos={filteredData}
        currentPage={currentPage}
        totalPages={totalPages}
        handlePageChange={handlePageChange}
      />
    </div>
  );
}
