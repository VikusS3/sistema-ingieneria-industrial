"use client";
import { useState } from "react";
import DelegadoForm from "./DelegadoForm";
import DelegadoList from "./DelegadoList";
import { BackToDashboard } from "@/app/components/BackToDashboard";
import Modal from "@/app/components/Modal";

export default function Page() {
  const [delegadoId, setDelegadoId] = useState<number | undefined>(undefined);
  const [shouldFetch, setShouldFetch] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleDelegadoChange = (id?: number) => {
    setDelegadoId(id);
    setShouldFetch((prev) => !prev);
    setIsModalOpen(true);
  };

  const openModal = () => {
    setIsModalOpen(true);
    setDelegadoId(undefined);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setDelegadoId(undefined);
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
          <h1 className="text-2xl font-bold mb-6">Gestión de Delegados</h1>
          <button
            onClick={openModal}
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
          >
            Agregar Delegado
          </button>
        </div>

        <Modal
          isOpen={isModalOpen}
          onClose={closeModal}
          title="Agregar/Editar Delegado"
        >
          <DelegadoForm
            delegadoId={delegadoId}
            onDelegadoChange={handleDelegadoChange}
            onSubmitSuccess={onSubmitSuccess}
          />
        </Modal>
        <div className="flex flex-col gap-4">
          <DelegadoList
            shouldRefresh={shouldFetch}
            onDelegadoChange={handleDelegadoChange}
            isModalOpen={isModalOpen}
          />
        </div>
      </div>
    </div>
  );
}
