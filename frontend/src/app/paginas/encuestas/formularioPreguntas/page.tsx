"use client";
import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import PreguntaList from "./PreguntasList";
import Modal from "@/src/app/components/modals/Modal";
import useModal from "@/src/app/hooks/Modal/useModal";
import { PreguntasForm } from "./PreguntasForm";
import { useState } from "react";
import { BackToDashboard } from "@/src/app/components/backButtons/BackToDashboard";

const Page = () => {
  const searchParams = useSearchParams();
  const formularioId = searchParams.get("id");
  const [shouldFetch, setShouldFetch] = useState(false);
  const {
    handleChange: handlePreguntaChange,
    closeModal,
    isModalOpen,
    itemId,
    onSubmitSuccess,
    openModal,
  } = useModal(setShouldFetch);

  if (!formularioId) {
    return <p>Error: No se proporcionó el ID del formulario.</p>;
  }

  return (
    <Suspense fallback={<div>Loading...</div>}>
      <div className="min-h-screen bg-gray-50 p-8">
        <div className="max-w-6xl mx-auto bg-white shadow-lg rounded-lg p-6">
          <div className="mb-8">
            <BackToDashboard />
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

          <Modal
            isOpen={isModalOpen}
            onClose={closeModal}
            title="Agregar/Editar Delegado"
          >
            <PreguntasForm
              formularioId={Number(formularioId)}
              preguntaId={itemId}
              onPreguntaChange={handlePreguntaChange}
              onSubmitSuccess={onSubmitSuccess}
            />
          </Modal>
          <PreguntaList
            formularioId={Number(formularioId)}
            shouldRefresh={shouldFetch}
            onPreguntaChange={handlePreguntaChange}
            isModalOpen={isModalOpen}
          />
        </div>
      </div>
    </Suspense>
  );
};

export default Page;
