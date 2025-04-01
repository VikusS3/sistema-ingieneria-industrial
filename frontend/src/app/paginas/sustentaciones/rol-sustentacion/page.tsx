"use client";
import { useState } from "react";
import Modal from "@/src/app/components/modals/Modal";
import useModal from "@/src/app/hooks/Modal/useModal";
import AuthGuard from "@/src/app/components/ui/AuthGuard";
import SustentacionesList from "./SustentacionesList";
import SustentacionesForm from "./SustentacionesForm";
import { useNavigateTo } from "@/src/app/utils/navigationUtils";
import { BackToDashboardSustentaciones } from "@/src/app/components/backButtons/BackToDashboardSustentacion";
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
    itemId: sustentacionId,
  } = useModal(setShouldFetch);

  const handleEstadisticPage = () => {
    navigateTo("../estadisticas/sustentaciones/rol-sustentaciones");
  };

  return (
    <AuthGuard>
      <div className="min-h-screen bg-gray-50 p-8">
        <div className="max-w-[82rem] mx-auto bg-white shadow-lg rounded-lg p-6">
          <div className="mb-6">
            <BackToDashboardSustentaciones />
          </div>
          <div className="flex justify-between items-center mb-8 border-b pb-4">
            <h1 className="text-3xl font-semibold text-gray-800">
              Gestión de Sustentaciones
            </h1>
            <div className="flex gap-2">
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
                + Agregar Sustentación
              </button>
            </div>
          </div>

          <Modal
            isOpen={isModalOpen}
            onClose={closeModal}
            title="Registrar/Editar Sustentación"
          >
            <SustentacionesForm
              sustentacionId={sustentacionId}
              onSustentacionChange={handleChange}
              onSubmitSuccess={onSubmitSuccess}
            />
          </Modal>
          <div className="flex flex-col gap-4">
            <SustentacionesList
              shouldRefresh={shouldFetch}
              onSustentacionChange={handleChange}
              isModalOpen={isModalOpen}
            />
          </div>
        </div>
      </div>
    </AuthGuard>
  );
}
