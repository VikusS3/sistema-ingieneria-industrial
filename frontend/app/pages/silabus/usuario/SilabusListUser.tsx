"use client";
import { TableSilabusUser } from "@/app/components/silabus/TableSilabusUser";
import SearchBar from "@/app/components/SearchBar";
import SkeletonHorario from "@/app/components/skeletons/SkeletonHorario";
import { searchFieldsSilabus } from "@/app/constants/searchFields";
import { useSilabus } from "@/app/hooks/Silabus/useSilabus";
import useFilter from "@/app/hooks/Filtros/useFilter";
import { relatedFieldsSilabus } from "@/app/constants/relatedFields";
import { useState } from "react";
import { RefreshCcw } from "lucide-react";

interface SilabusListUserProps {
  shouldRefresh: boolean;
  onSilabusChange: (id?: number) => void;
  isModalOpen?: boolean;
}

export default function SilabusListUser({
  shouldRefresh,
  onSilabusChange,
  isModalOpen,
}: SilabusListUserProps) {
  const [refreshKey, setRefreshKey] = useState(0);
  const { loading, silabus, handlePageChange, totalPages, currentPage } =
    useSilabus(refreshKey > 0 || shouldRefresh, onSilabusChange);

  const { filteredData, setQuery, setSearchField } = useFilter(
    silabus,
    "id_curso",
    relatedFieldsSilabus
  );

  if (loading && !isModalOpen) {
    return <SkeletonHorario />;
  }

  const handleRefresh = () => {
    setRefreshKey((prev) => prev + 1);
  };

  return (
    <div className="p-6 bg-white rounded-lg shadow-md">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">
        Lista de Silabus
      </h2>

      <div className="mb-4">
        <SearchBar
          fields={searchFieldsSilabus}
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

      <TableSilabusUser
        silabus={filteredData}
        currentPage={currentPage}
        totalPages={totalPages}
        handlePageChange={handlePageChange}
      />
    </div>
  );
}
