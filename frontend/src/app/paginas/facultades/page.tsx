"use client";
import { useState } from "react";

import { BackToDashboard } from "@/src/app/components/backButtons/BackToDashboard";
import Modal from "@/src/app/components/modals/Modal";
import useModal from "@/src/app/hooks/Modal/useModal";
import AuthGuard from "@/src/app/components/ui/AuthGuard";
import { useNavigateTo } from "../../utils/navigationUtils";
import { ChartArea } from "lucide-react";
import FacultadesList from "./FacultadList";
import FacultadForm from "./FacultadForm";

export default function Page() {
  const [shouldFetch, setShouldFetch] = useState(false);
  const { navigateTo } = useNavigateTo();
  const {
    isModalOpen,
    handleChange,
    openModal,
    closeModal,
    onSubmitSuccess,
    itemId,
  } = useModal(setShouldFetch);

  const handleEstadisticPage = () => {
    navigateTo("./estadisticas/facultades");
  };
  return (
    <AuthGuard>
      <div className="min-h-screen bg-gray-50 p-8">
        <div className="max-w-6xl mx-auto bg-white shadow-lg rounded-lg p-6">
          <div className="mb-8">
            <BackToDashboard />
          </div>
          <div className="flex justify-between items-center mb-8 border-b pb-4">
            <h1 className="text-3xl font-semibold text-gray-800">
              Gestión de Facultades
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
                + Agregar Facultad
              </button>
            </div>
          </div>

          <Modal
            isOpen={isModalOpen}
            onClose={closeModal}
            title="Registrar/Editar Facultad"
          >
            <FacultadForm
              facultadId={itemId}
              onFacultadChange={handleChange}
              onSubmitSuccess={onSubmitSuccess}
            />
          </Modal>
          <div className="flex flex-col gap-4">
            <FacultadesList
              shouldRefresh={shouldFetch}
              onFacultadesChange={handleChange}
              isModalOpen={isModalOpen}
            />
          </div>
        </div>
      </div>
    </AuthGuard>
  );
}
