"use client";
import { useState } from "react";
import DelegadoForm from "./DelegadoForm";
import DelegadoList from "./DelegadoList";
import { BackToDashboard } from "@/app/components/BackToDashboard";
import Modal from "@/app/components/Modal";
import useModal from "@/app/hooks/Modal/useModal";
import AuthGuard from "@/app/components/AuthGuard";

export default function Page() {
  const [shouldFetch, setShouldFetch] = useState(false);
  const {
    isModalOpen,
    handleChange,
    openModal,
    closeModal,
    onSubmitSuccess,
    itemId,
  } = useModal(setShouldFetch);

  return (
    <AuthGuard>
      <div className="min-h-screen bg-gray-100 p-8 ">
        <div className="max-w-5xl mx-auto">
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
              delegadoId={itemId}
              onDelegadoChange={handleChange}
              onSubmitSuccess={onSubmitSuccess}
            />
          </Modal>
          <div className="flex flex-col gap-4">
            <DelegadoList
              shouldRefresh={shouldFetch}
              onDelegadoChange={handleChange}
              isModalOpen={isModalOpen}
            />
          </div>
        </div>
      </div>
    </AuthGuard>
  );
}
