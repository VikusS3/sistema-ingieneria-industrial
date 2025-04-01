"use client";
import AuthGuard from "@/src/app/components/ui/AuthGuard";
import Modal from "@/src/app/components/modals/Modal";
import useModal from "@/src/app/hooks/Modal/useModal";
import { useState } from "react";
import { FormularioForm } from "../../encuestas/formulario/FormularioForm";
import FormularioList from "../../encuestas/formulario/FormularioList";

export default function Page() {
  const [shouldFetch, setShouldFetch] = useState(false);
  const {
    handleChange,
    closeModal,
    isModalOpen,
    itemId,
    onSubmitSuccess,
    openModal,
  } = useModal(setShouldFetch);
  return (
    <AuthGuard>
      <div className="min-h-screen bg-gray-50 p-8">
        <div className="max-w-6xl mx-auto bg-white shadow-lg rounded-lg p-6">
          <div className="flex justify-between items-center mb-8 border-b pb-4">
            <h1 className="text-3xl font-semibold text-gray-800">
              Gestión de Encuestas
            </h1>
            <div className="flex gap-4">
              <button
                onClick={openModal}
                className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 shadow transition duration-300"
              >
                Agregar Encuesta
              </button>
            </div>
          </div>

          <Modal
            isOpen={isModalOpen}
            onClose={closeModal}
            title="Registrar/Editar Encuesta"
          >
            <FormularioForm
              formularioId={itemId}
              onFormularioChange={handleChange}
              onSubmitSuccess={onSubmitSuccess}
            />
          </Modal>
          <div className="flex flex-col gap-6">
            <FormularioList
              shouldRefresh={shouldFetch}
              onFormularioChange={handleChange}
            />
          </div>
        </div>
      </div>
    </AuthGuard>
  );
}
