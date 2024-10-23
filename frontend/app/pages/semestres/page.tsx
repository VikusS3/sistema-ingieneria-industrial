"use client";
import { useState } from "react";
import SemestreForm from "./SemestreForm";
import SemestreList from "./SemestreList";
import { BackToDashboard } from "@/app/components/BackToDashboard";
import Modal from "@/app/components/Modal";

export default function Page() {
  const [semestreId, setSemestreId] = useState<number | undefined>(undefined);
  const [shouldFetch, setShouldFetch] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleSemestreChange = (id?: number) => {
    setSemestreId(id);
    setShouldFetch((prev) => !prev);
    setIsModalOpen(true);
  };

  const openModal = () => {
    setIsModalOpen(true);
    setSemestreId(undefined);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSemestreId(undefined);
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
          <h1 className="text-2xl font-bold">Gestión de Semestre</h1>
          <button
            onClick={openModal}
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
          >
            Agregar Semestre
          </button>
        </div>

        <Modal
          isOpen={isModalOpen}
          onClose={closeModal}
          title="Agregar/Editar Semestre"
        >
          <SemestreForm
            semestreId={semestreId}
            onSemestreChange={handleSemestreChange}
            onSubmitSuccess={onSubmitSuccess}
          />
        </Modal>
        <div className="flex flex-col gap-4">
          <SemestreList
            shouldRefresh={shouldFetch}
            onSemestreChange={handleSemestreChange}
            isModalOpen={isModalOpen}
          />
        </div>
      </div>
    </div>
  );
}
