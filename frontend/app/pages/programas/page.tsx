"use client";
import { useState } from "react";
import ProgramaList from "./ProgramaList";
import ProgramaForm from "./ProgramaForm";
import { BackToDashboard } from "@/app/components/BackToDashboard";
import Modal from "@/app/components/Modal";

export default function Page() {
  const [programaId, setProgramaId] = useState<number | undefined>(undefined);
  const [shouldFetch, setShouldFetch] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleProgramaChange = (id?: number) => {
    setProgramaId(id);
    setShouldFetch((prev) => !prev);
    setIsModalOpen(true);
  };

  const openModal = () => {
    setIsModalOpen(true);
    setProgramaId(undefined);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setProgramaId(undefined);
  };

  const onSubmitSuccess = () => {
    setShouldFetch((prev) => !prev);
    setIsModalOpen(false);
  };
  return (
    <div className="min-h-screen bg-gray-100 p-8 ">
      <div className="max-w-4xl mx-auto">
        <div className="mb-6">
          <BackToDashboard />
        </div>
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold mb-6">Gestión de Programas</h1>
          <button
            onClick={openModal}
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
          >
            Agregar Programas
          </button>
        </div>

        <Modal
          isOpen={isModalOpen}
          onClose={closeModal}
          title="Agregar/Editar Programas"
        >
          <ProgramaForm
            programaId={programaId}
            onProgramaChange={handleProgramaChange}
            onSubmitSuccess={onSubmitSuccess}
          />
        </Modal>
        <div className="flex flex-col gap-4">
          <ProgramaList
            shouldRefresh={shouldFetch}
            onProgramaChange={handleProgramaChange}
            isModalOpen={isModalOpen}
          />
        </div>
      </div>
    </div>
  );
}
