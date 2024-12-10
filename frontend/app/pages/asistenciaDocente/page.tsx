"use client";
import RegistroAsistenciaDocenteList from "./AsistenciaDocenteList";
import { BackToDashboard } from "@/app/components/BackToDashboard";
import { useRouter } from "next/navigation";
import AuthGuard from "@/app/components/AuthGuard";
import useModal from "@/app/hooks/Modal/useModal";
import { useState } from "react";
import Modal from "@/app/components/Modal";
import { AsistenciaDocenteForm } from "./AsistenciaDocenteForm";

export default function Page() {
  const router = useRouter();
  const [shouldFetch, setShouldFetch] = useState(false);
  const {
    isModalOpen,
    handleChange,
    openModal,
    closeModal,
    onSubmitSuccess,
    itemId: horarioId,
  } = useModal(setShouldFetch);
  const handleEstadisticPage = () => {
    router.push("./estadisticas/asistenciaDocente");
  };

  return (
    <AuthGuard>
      <div className="min-h-screen bg-gray-200 p-8 ">
        <div className="max-w-[78rem] mx-auto">
          <div className="mb-6">
            <BackToDashboard />
          </div>
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-2xl font-bold mb-6">
              Gestión de Asistencia Docente
            </h1>
            <div className="flex gap-2">
              <button
                onClick={handleEstadisticPage}
                className="bg-purple-500 text-white px-4 py-2 rounded hover:bg-purple-600"
              >
                Ver Estadisticas
              </button>
            </div>
          </div>
          <Modal
            isOpen={isModalOpen}
            onClose={closeModal}
            title="Agregar/Editar Asistencia Docente"
          >
            <AsistenciaDocenteForm
              horarioId={horarioId}
              onJustificacionChange={handleChange}
              onSubmitSuccess={onSubmitSuccess}
            />
          </Modal>
          <RegistroAsistenciaDocenteList
            shouldRefresh={shouldFetch}
            onAsistenciaDocenteChange={handleChange}
            isModalOpen={isModalOpen}
          />
        </div>
      </div>
    </AuthGuard>
  );
}
