"use client";
import { useState } from "react";
import ActividadList from "./ActividadList";
import ActividadForm from "./ActividadForm";
import { BackToDashboard } from "@/src/app/components/backButtons/BackToDashboard";
import Modal from "@/src/app/components/modals/Modal";
import useModal from "@/src/app/hooks/Modal/useModal";
import AuthGuard from "@/src/app/components/ui/AuthGuard";

export default function Page() {
  const [shouldFetch, setShouldFetch] = useState(false);

  const {
    isModalOpen,
    handleChange,
    openModal,
    closeModal,
    onSubmitSuccess,
    itemId: silabusId,
  } = useModal(setShouldFetch);
  return (
    <AuthGuard>
      <div className="min-h-screen bg-gray-50 p-8">
        <div className="max-w-7xl mx-auto bg-white shadow-lg rounded-lg p-6">
          <div className="mb-8">
            <BackToDashboard />
          </div>
          <div className="flex justify-between items-center mb-8 border-b pb-4">
            <h1 className="text-3xl font-semibold text-gray-800">
              Gestión de Actvidades
            </h1>
            <div className="flex gap-4">
              <button
                onClick={openModal}
                className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 shadow transition duration-300"
              >
                + Agregar Actividad
              </button>
            </div>
          </div>

          <Modal
            isOpen={isModalOpen}
            onClose={closeModal}
            title="Registrar/Editar Actividad"
            className="max-w-[80rem]"
          >
            <ActividadForm
              actividadId={silabusId}
              onActividadChange={handleChange}
              onSubmitSuccess={onSubmitSuccess}
            />
          </Modal>
          <div className="flex flex-col gap-4">
            <ActividadList
              shouldRefresh={shouldFetch}
              onActividadChange={handleChange}
              isModalOpen={isModalOpen}
            />
          </div>
        </div>
      </div>
    </AuthGuard>
  );
}
