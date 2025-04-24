"use client";
import { TableSilabusUser } from "@/src/app/components/silabus/TableSilabusUser";
import SearchBar from "@/src/app/components/ui/SearchBar";
import SkeletonHorario from "@/src/app/components/skeletons/SkeletonHorario";
import { searchFieldsSilabus } from "@/src/app/constants/searchFields";
import { useSilabus } from "@/src/app/hooks/Silabus/useSilabus";
import useFilter from "@/src/app/hooks/Filtros/useFilter";
import { relatedFieldsSilabus } from "@/src/app/constants/relatedFields";
import { RefreshCcw } from "lucide-react";
import { SilabusListUserProps } from "@/src/app/types/Silabus";

export default function SilabusListUser({ isModalOpen }: SilabusListUserProps) {
  const { loading, silabus, refetchSilabus } = useSilabus();

  const { filteredData, setQuery, setSearchField } = useFilter(
    silabus,
    "id_curso",
    relatedFieldsSilabus
  );

  if (loading && !isModalOpen) {
    return <SkeletonHorario />;
  }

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
          onClick={() => refetchSilabus()}
          type="button"
          aria-label="Refresh"
          className="flex items-center px-4 py-2 gap-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition duration-200"
        >
          <RefreshCcw />
        </button>
      </div>

      <TableSilabusUser silabus={filteredData} />
    </div>
  );
}
