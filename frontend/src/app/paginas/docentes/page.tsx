"use client";
import { useState } from "react";
import DocenteList from "./DocenteList";
import { DocenteForm } from "./DocenteForm";
import { BackToDashboard } from "@/src/app/components/BackToDashboard";
import Modal from "@/src/app/components/Modal";
import useModal from "@/src/app/hooks/Modal/useModal";
import AuthGuard from "@/src/app/components/AuthGuard";
import { useRouter } from "next/navigation";
export default function Page() {
  const [shouldFetch, setShouldFetch] = useState(false);
  const router = useRouter();
  const {
    isModalOpen,
    handleChange,
    openModal,
    closeModal,
    onSubmitSuccess,
    itemId: docenteId,
  } = useModal(setShouldFetch);

  const handleEstadisticPage = () => {
    router.push("./estadisticas/docentes");
  };

  return (
    <AuthGuard>
      <div className="min-h-screen bg-gray-200 p-8 ">
        <div className="max-w-[78rem] mx-auto">
          <div className="mb-6">
            <BackToDashboard />
          </div>
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-2xl font-bold mb-6">Gestión de Docentes</h1>
            <div className="flex gap-2">
              <button
                onClick={handleEstadisticPage}
                className="bg-purple-500 text-white px-4 py-2 rounded hover:bg-purple-600"
              >
                Ver Estadisticas
              </button>

              <button
                onClick={openModal}
                className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
              >
                Agregar Docente
              </button>
            </div>
          </div>

          <Modal
            isOpen={isModalOpen}
            onClose={closeModal}
            title="Agregar/Editar Docente"
          >
            <DocenteForm
              docenteId={docenteId}
              onDocenteChange={handleChange}
              onSubmitSuccess={onSubmitSuccess}
            />
          </Modal>
          <div className="flex flex-col gap-4">
            <DocenteList
              shouldRefresh={shouldFetch}
              onDocenteChange={handleChange}
              isModalOpen={isModalOpen}
            />
          </div>
        </div>
      </div>
    </AuthGuard>
  );
}
