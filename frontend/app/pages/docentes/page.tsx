"use client";
import { useState } from "react";
import DocenteList from "./DocenteList";
import { DocenteForm } from "./DocenteForm";
import { BackToDashboard } from "@/app/components/BackToDashboard";
import Modal from "@/app/components/Modal";
export default function Page() {
  const [docenteId, setDocenteId] = useState<number | undefined>(undefined);
  const [shouldFetch, setShouldFetch] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleDocenteChange = (id?: number) => {
    setDocenteId(id);
    setShouldFetch((prev) => !prev);
    setIsModalOpen(true);
  };

  const openModal = () => {
    setIsModalOpen(true);
    setDocenteId(undefined);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setDocenteId(undefined);
  };

  const onSubmitSuccess = () => {
    setShouldFetch((prev) => !prev);
    setIsModalOpen(false);
  };
  return (
    <div className="min-h-screen bg-gray-100 p-8 ">
      <div className="max-w-6xl mx-auto">
        <div className="mb-6">
          <BackToDashboard />
        </div>
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold mb-6">Gestión de Docentes</h1>
          <button
            onClick={openModal}
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
          >
            Agregar Docente
          </button>
        </div>

        <Modal
          isOpen={isModalOpen}
          onClose={closeModal}
          title="Agregar/Editar Docente"
        >
          <DocenteForm
            docenteId={docenteId}
            onDocenteChange={handleDocenteChange}
            onSubmitSuccess={onSubmitSuccess}
          />
        </Modal>
        <div className="flex flex-col gap-4">
          <DocenteList
            shouldRefresh={shouldFetch}
            onDocenteChange={handleDocenteChange}
            isModalOpen={isModalOpen}
          />
        </div>
      </div>
    </div>
  );
}
