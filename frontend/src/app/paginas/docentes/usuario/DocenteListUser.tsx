"use client";

import { TableDocentesUser } from "@/src/app/components/docentes/TableDocenteUser";
import SearchBar from "@/src/app/components/SearchBar";
import SkeletonDocentes from "@/src/app/components/skeletons/SkeletonDocentes";
import { searchFieldsDocentes } from "@/src/app/constants/searchFields";
import { useDocentesForUser } from "@/src/app/hooks/Docentes/useDocentes";
import useFilter from "@/src/app/hooks/Filtros/useFilter";
import { RefreshCcw } from "lucide-react";
import { useState } from "react";

interface DocenteListProps {
  shouldRefresh: boolean;
  onDocenteChange: (id?: number) => void;
  isModalOpen?: boolean;
}

export default function DocenteListUser({
  shouldRefresh,

  isModalOpen,
}: DocenteListProps) {
  const [refreshKey, setRefreshKey] = useState(0);
  const { docentesForUsers, loading } = useDocentesForUser(
    refreshKey > 0 || shouldRefresh
  );

  const { setSearchField, setQuery, filteredData } = useFilter(
    docentesForUsers,
    "nombre"
  );

  const handleRefresh = () => {
    setRefreshKey((prev) => prev + 1);
  };

  if (loading && !isModalOpen) {
    return <SkeletonDocentes />;
  }

  return (
    <div className="p-6 bg-white rounded-lg shadow-md">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">
        Lista de Docente
      </h2>

      <div className="mb-4">
        <SearchBar
          fields={searchFieldsDocentes}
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

      <TableDocentesUser
        docentes={filteredData}
        // currentPage={currentPage}
        // totalPages={totalPages}
        // handlePageChange={handlePageChange}
      />
    </div>
  );
}
