"use client";

import PreguntaListComponent from "@/src/app/components/preguntas/PreguntasList";
import { usePreguntas } from "@/src/app/hooks/Preguntas/usePreguntas";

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

  if (loading && !isModalOpen) {
    return <div>Loading...</div>;
  }
  return (
    <div className="p-5 bg-gray-100 rounded-lg">
      <PreguntaListComponent
        formularioId={formularioId}
        preguntas={preguntas}
        error={error}
        onPreguntaChange={onPreguntaChange}
        handleDeletePregunta={handleDeletePregunta}
      />
    </div>
  );
};

export default PreguntaList;
