"use client";
import { useState } from "react";
import HorarioList from "./HorarioList";
import HorarioForm from "./HorarioForm";
import { BackToDashboard } from "@/app/components/BackToDashboard";
import Modal from "@/app/components/Modal";

export default function Page() {
  const [shouldFetch, setShouldFetch] = useState(false);
  const [horarioId, setHorarioId] = useState<number | undefined>(undefined);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const handleHorarioChange = (id?: number) => {
    setHorarioId(id);
    setShouldFetch((prev) => !prev);
    setIsModalOpen(true);
  };

  const openModal = () => {
    setIsModalOpen(true);
    setHorarioId(undefined);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setHorarioId(undefined);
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
          <h1 className="text-2xl font-bold mb-6">Gestión de Horarios</h1>
          <button
            onClick={openModal}
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
          >
            Agregar Horario
          </button>
        </div>

        <Modal
          isOpen={isModalOpen}
          onClose={closeModal}
          title="Agregar/Editar Horario"
        >
          <HorarioForm
            horarioId={horarioId}
            onHorarioChange={handleHorarioChange}
            onSubmitSuccess={onSubmitSuccess}
          />
        </Modal>
        <div className="flex flex-col gap-4">
          <HorarioList
            shouldRefresh={shouldFetch}
            onHorarioChange={handleHorarioChange}
            isModalOpen={isModalOpen}
          />
        </div>
      </div>
    </div>
  );
}
