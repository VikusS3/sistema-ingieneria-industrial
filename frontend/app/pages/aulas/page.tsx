// frontend/app/Page.tsx
"use client";
import { useState } from "react";
import AulaForm from "./AulaForm";
import AulaList from "./AulaList";
import { BackToDashboard } from "@/app/components/BackToDashboard";
import Modal from "@/app/components/Modal";
import useModal from "@/app/hooks/Modal/useModal";

export default function Page() {
  //const [aulaId, setAulaId] = useState<number | undefined>(undefined);
  const [shouldFetch, setShouldFetch] = useState(false);
  const {
    isModalOpen,
    handleChange,
    openModal,
    closeModal,
    onSubmitSuccess,
    itemId,
  } = useModal(setShouldFetch);
  // const [isModalOpen, setIsModalOpen] = useState(false);

  // const handleAulaChange = (id?: number) => {
  //   setAulaId(id);
  //   setShouldFetch((prev) => !prev);
  //   setIsModalOpen(true);
  // };

  // const openModal = () => {
  //   setIsModalOpen(true);
  //   setAulaId(undefined);
  // };

  // const closeModal = () => {
  //   setIsModalOpen(false);
  //   setAulaId(undefined);
  // };

  // const onSubmitSuccess = () => {
  //   setShouldFetch((prev) => !prev);
  //   setIsModalOpen(false); // Cerramos el modal después de agregar o editar
  // };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-4xl mx-auto">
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
  );
}
