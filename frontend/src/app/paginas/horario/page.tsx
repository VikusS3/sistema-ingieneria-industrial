"use client";
import { useState } from "react";
import HorarioList from "./HorarioList";
import HorarioForm from "./HorarioForm";
import { BackToDashboard } from "@/src/app/components/BackToDashboard";
import Modal from "@/src/app/components/Modal";
import useModal from "@/src/app/hooks/Modal/useModal";
import AuthGuard from "@/src/app/components/AuthGuard";

export default function Page() {
  const [shouldFetch, setShouldFetch] = useState(false);
  const {
    isModalOpen,
    handleChange,
    openModal,
    closeModal,
    onSubmitSuccess,
    itemId: horarioId,
  } = useModal(setShouldFetch);

  return (
    <AuthGuard>
      <div className="min-h-screen bg-gray-200 p-8 ">
        <div className="max-w-[82rem] mx-auto">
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
              onHorarioChange={handleChange}
              onSubmitSuccess={onSubmitSuccess}
            />
          </Modal>
          <div className="flex flex-col gap-4">
            <HorarioList
              shouldRefresh={shouldFetch}
              onHorarioChange={handleChange}
              isModalOpen={isModalOpen}
            />
          </div>
        </div>
      </div>
    </AuthGuard>
  );
}
