"use client";
import { TableSilabus } from "@/app/components/silabus/TableSilabus";
import SearchBar from "@/app/components/SearchBar";
import { relatedFieldsSilabus } from "@/app/constants/relatedFields";
import { searchFieldsSilabus } from "@/app/constants/searchFields";
import useFilter from "@/app/hooks/Filtros/useFilter";
import { useSilabus } from "@/app/hooks/Silabus/useSilabus";
import SkeletonHorario from "@/app/components/skeletons/SkeletonHorario";

interface SilabusListProps {
  shouldRefresh: boolean;
  onSilabusChange: (id?: number) => void;
  isModalOpen?: boolean;
}

export default function SilabusList({
  shouldRefresh,
  onSilabusChange,
  isModalOpen,
}: SilabusListProps) {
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
      <TableSilabus
        silabus={filteredData}
        onSilabusChange={onSilabusChange}
        handleDelete={handleDelete}
        totalPages={totalPages}
        currentPage={currentPage}
        handlePageChange={handlePageChange}
      />
    </div>
  );
}
