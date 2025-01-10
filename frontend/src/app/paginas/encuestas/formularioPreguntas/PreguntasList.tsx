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
    <div>
      <h2>Lista de Preguntas del Formulario {formularioId}</h2>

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
