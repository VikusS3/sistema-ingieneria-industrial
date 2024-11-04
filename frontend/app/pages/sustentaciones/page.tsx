"use client";
import { useState } from "react";
import { BackToDashboard } from "@/app/components/BackToDashboard";
import Modal from "@/app/components/Modal";
import useModal from "@/app/hooks/Modal/useModal";
import AuthGuard from "@/app/components/AuthGuard";
import SustentacionesList from "./SustentacionesList";
import SustentacionesForm from "./SustentacionesForm";

export default function Page() {
  const [shouldFetch, setShouldFetch] = useState(false);
  const {
    isModalOpen,
    handleChange,
    openModal,
    closeModal,
    onSubmitSuccess,
    itemId: sustentacionId,
  } = useModal(setShouldFetch);

  return (
    <AuthGuard>
      <div className="min-h-screen bg-gray-200 p-8 ">
        <div className="max-w-[90rem] mx-auto">
          <div className="mb-6">
            <BackToDashboard />
          </div>
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-2xl font-bold mb-6">
              Gestión de Sustentaciones
            </h1>
            <button
              onClick={openModal}
              className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
            >
              Agregar Sustentación
            </button>
          </div>

          <Modal
            isOpen={isModalOpen}
            onClose={closeModal}
            title="Agregar/Editar Sustentación"
          >
            <SustentacionesForm
              sustentacionId={sustentacionId}
              onSustentacionChange={handleChange}
              onSubmitSuccess={onSubmitSuccess}
            />
          </Modal>
          <div className="flex flex-col gap-4">
            <SustentacionesList
              shouldRefresh={shouldFetch}
              onSustentacionChange={handleChange}
              isModalOpen={isModalOpen}
            />
          </div>
        </div>
      </div>
    </AuthGuard>
  );
}
