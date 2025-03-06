"use client";
import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import PreguntaList from "./PreguntasList";
import useModal from "@/src/app/hooks/Modal/useModal";
import { PreguntasForm } from "./PreguntasForm";
import { BackToDashboardForm } from "@/src/app/components/backButtons/BackToForms";
import ModalEncuesta from "@/src/app/components/modals/ModalEncuesta";

const Page = () => {
  const searchParams = useSearchParams();
  const [formularioId, setFormularioId] = useState<number | null>(null);
  const [shouldFetch, setShouldFetch] = useState(false);
  const {
    handleChange: handlePreguntaChange,
    closeModal,
    isModalOpen,
    itemId,
    onSubmitSuccess,
    openModal,
  } = useModal(setShouldFetch);

  useEffect(() => {
    const id = searchParams.get("id");
    if (id) {
      setFormularioId(Number(id));
    }
  }, [searchParams]);

  if (formularioId === null) {
    return <p>Error: No se proporcionó el ID del formulario.</p>;
  }

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-6xl mx-auto bg-gray-200/50 shadow-lg rounded-lg p-6">
        <div className="mb-8">
          <BackToDashboardForm />
        </div>
        <div className="flex justify-between items-center mb-8 border-b pb-4">
          <h1 className="text-3xl font-semibold text-gray-800">
            Gestión de Preguntas
          </h1>
          <button
            onClick={openModal}
            className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 shadow transition duration-300"
          >
            + Agregar Pregunta
          </button>
        </div>

        <ModalEncuesta
          isOpen={isModalOpen}
          onClose={closeModal}
          title="Registrar/Editar Pregunta"
        >
          {formularioId && (
            <PreguntasForm
              formularioId={Number(formularioId)}
              preguntaId={itemId}
              onPreguntaChange={handlePreguntaChange}
              onSubmitSuccess={onSubmitSuccess}
            />
          )}
        </ModalEncuesta>

        {formularioId && (
          <PreguntaList
            formularioId={Number(formularioId)}
            shouldRefresh={shouldFetch}
            onPreguntaChange={handlePreguntaChange}
            isModalOpen={isModalOpen}
          />
        )}
      </div>
    </div>
  );
};

export default Page;
