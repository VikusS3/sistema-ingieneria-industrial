// frontend/app/Page.tsx
"use client";
import { useState } from "react";
import AulaForm from "./AulaForm";
import AulaList from "./AulaList";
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
    itemId,
  } = useModal(setShouldFetch);

  return (
    <AuthGuard>
      <div className="min-h-screen bg-gray-100 p-8">
        <div className="max-w-6xl mx-auto">
          {/* Botón para volver al dashboard */}
          <div className="mb-6">
            <BackToDashboard />
          </div>

          {/* Título y botón para abrir el modal */}
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-2xl font-bold">Gestión de Aulas</h1>
            <button
              onClick={openModal} // Abrir modal para agregar nueva aula
              className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
            >
              Agregar Aula
            </button>
          </div>

          {/* Modal para agregar o editar aulas */}
          <Modal
            isOpen={isModalOpen}
            onClose={closeModal}
            title="Agregar/Editar Aula"
          >
            <AulaForm
              aulaId={itemId} // Pasar el ID del aula al formulario
              onAulaChange={handleChange} // Cambiar aula en función de la ID
              onSubmitSuccess={onSubmitSuccess} // Manejar el éxito de la sumisión
            />
          </Modal>

          {/* Lista de aulas */}
          <div className="flex flex-col gap-4">
            <AulaList
              shouldRefresh={shouldFetch} // Prop para refrescar la lista
              onAulaChange={handleChange} // Usar para editar
              isModalOpen={isModalOpen} // Pasar el estado del modal si es necesario
            />
          </div>
        </div>
      </div>
    </AuthGuard>
  );
}
