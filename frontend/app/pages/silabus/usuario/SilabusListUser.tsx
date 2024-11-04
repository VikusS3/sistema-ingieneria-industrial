"use client";
import { TableSilabusUser } from "@/app/components/silabus/TableSilabusUser";
import SearchBar from "@/app/components/SearchBar";
import SkeletonHorario from "@/app/components/skeletons/SkeletonHorario";
import { searchFieldsSilabus } from "@/app/constants/searchFields";
import { useSilabus } from "@/app/hooks/Silabus/useSilabus";
import useFilter from "@/app/hooks/Filtros/useFilter";
import { relatedFieldsSilabus } from "@/app/constants/relatedFields";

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
  const {
    handleDelete,
    loading,
    silabus,
    handlePageChange,
    totalPages,
    currentPage,
  } = useSilabus(shouldRefresh, onSilabusChange);

  const { filteredData, setQuery, setSearchField } = useFilter(
    silabus,
    "id_curso",
    relatedFieldsSilabus
  );

  if (loading && !isModalOpen) {
    return <SkeletonHorario />;
  }

  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Lista de Silabus</h2>
      <SearchBar
        fields={searchFieldsSilabus}
        onSearch={(field, searchQuery) => {
          setSearchField(field);
          setQuery(searchQuery);
        }}
      />
      <TableSilabusUser
        silabus={filteredData}
        totalPages={totalPages}
        handlePageChange={handlePageChange}
        currentPage={currentPage}
      />
    </div>
  );
}
