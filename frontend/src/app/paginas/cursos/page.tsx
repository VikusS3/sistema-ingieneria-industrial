"use client";
import { useState } from "react";
import CursosList from "./CursosList";
import CursosForm from "./CursosForm";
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
    itemId,
  } = useModal(setShouldFetch);

  const handleEstadisticPage = () => {
    router.push("./estadisticas/cursos");
  };
  return (
    <AuthGuard>
      <div className="min-h-screen bg-gray-100 p-8 ">
        <div className="max-w-6xl mx-auto">
          <div className="mb-6">
            <BackToDashboard />
          </div>
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-2xl font-bold mb-6">Gestión de Cursos</h1>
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
                Agregar Curso
              </button>
            </div>
          </div>

          <Modal
            isOpen={isModalOpen}
            onClose={closeModal}
            title="Agregar/Editar Curso"
          >
            <CursosForm
              cursoId={itemId}
              onCursoChange={handleChange}
              onSubmitSuccess={onSubmitSuccess}
            />
          </Modal>
          <div className="flex flex-col gap-4">
            <CursosList
              shouldRefresh={shouldFetch}
              onCursoChange={handleChange}
              isModalOpen={isModalOpen}
            />
          </div>
        </div>
      </div>
    </AuthGuard>
  );
}
