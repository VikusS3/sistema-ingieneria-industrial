"use client";
import { useState } from "react";
import DocenteList from "./DocenteList";
import { DocenteForm } from "./DocenteForm";
import { BackToDashboard } from "@/src/app/components/backButtons/BackToDashboard";
import Modal from "@/src/app/components/modals/Modal";
import useModal from "@/src/app/hooks/Modal/useModal";
import AuthGuard from "@/src/app/components/ui/AuthGuard";
import { useNavigateTo } from "../../utils/navigationUtils";
import { ChartArea } from "lucide-react";
export default function Page() {
  const [shouldFetch, setShouldFetch] = useState(false);
  const { navigateTo } = useNavigateTo();
  const {
    isModalOpen,
    handleChange,
    openModal,
    closeModal,
    onSubmitSuccess,
    itemId: docenteId,
  } = useModal(setShouldFetch);

  const handleEstadisticPage = () => {
    navigateTo("./estadisticas/docentes");
  };

  return (
    <AuthGuard>
      <div className="min-h-screen bg-gray-50 p-8">
        <div className="max-w-[78rem] mx-auto bg-white shadow-lg rounded-lg p-6">
          <div className="mb-8">
            <BackToDashboard />
          </div>

          <div className="flex justify-between items-center mb-8 border-b pb-4">
            <h1 className="text-3xl font-semibold text-gray-800">
              Gestión de Docentes
            </h1>
            <div className="flex gap-4">
              <button
                onClick={handleEstadisticPage}
                className="bg-purple-500 text-white px-4 py-2 rounded-lg hover:bg-purple-600 shadow transition duration-300 flex gap-2 justify-center items-center"
              >
                <ChartArea className="w-5 h-5" />
                Ver Estadisticas
              </button>

              <button
                onClick={openModal}
                className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 shadow transition duration-300"
              >
                + Agregar Docente
              </button>
            </div>
          </div>

          <Modal
            isOpen={isModalOpen}
            onClose={closeModal}
            title="Registrar/Editar Docente"
            className="max-w-3xl"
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
