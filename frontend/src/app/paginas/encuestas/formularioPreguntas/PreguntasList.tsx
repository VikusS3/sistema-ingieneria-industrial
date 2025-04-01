"use client";

import PreguntaListComponent from "@/src/app/components/preguntas/PreguntasList";
import SearchBar from "@/src/app/components/ui/SearchBar";
import { usePreguntas } from "@/src/app/hooks/Preguntas/usePreguntas";
import { searchFieldPreguntas } from "@/src/app/constants/searchFields";
import useFilter from "@/src/app/hooks/Filtros/useFilter";

interface PreguntaListProps {
  shouldRefresh: boolean;
  formularioId: number;
  onPreguntaChange: (id?: number) => void;
  isModalOpen: boolean;
}

const PreguntaList: React.FC<PreguntaListProps> = ({
  shouldRefresh,
  formularioId,
  onPreguntaChange,
  isModalOpen,
}) => {
  const { error, handleDeletePregunta, loading, preguntas } = usePreguntas(
    shouldRefresh,
    formularioId
  );

  const { setSearchField, setQuery, filteredData } = useFilter(
    preguntas,
    "pregunta"
  );

  if (loading && !isModalOpen) {
    return <div>Loading...</div>;
  }
  return (
    <div className="p-5 bg-gray-100 rounded-lg">
      <SearchBar
        fields={searchFieldPreguntas}
        onSearch={(field, searchQuery) => {
          setSearchField(field);
          setQuery(searchQuery);
        }}
      />
      <PreguntaListComponent
        formularioId={formularioId}
        preguntas={filteredData}
        error={error}
        onPreguntaChange={onPreguntaChange}
        handleDeletePregunta={handleDeletePregunta}
        shouldRefresh={shouldRefresh}
        isModalOpen={isModalOpen}
      />
    </div>
  );
};

export default PreguntaList;
