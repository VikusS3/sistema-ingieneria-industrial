"use client";
import RegistroAsistenciaDocenteList from "./AsistenciaDocenteList";
import { BackToDashboard } from "@/src/app/components/backButtons/BackToDashboard";
import AuthGuard from "@/src/app/components/ui/AuthGuard";
import { useNavigateTo } from "@/src/app/utils/navigationUtils";
import { useState } from "react";
import Modal from "@/src/app/components/modals/Modal";
import { AsistenciaDocenteForm } from "./AsistenciaDocenteForm";
import useModalMarcacion from "../../hooks/Modal/useModalMarcacion";
import { ChartArea, FileText } from "lucide-react";

export default function Page() {
  const { navigateTo } = useNavigateTo();
  const [shouldFetch, setShouldFetch] = useState(false);
  const {
    isModalOpen,
    handleChange,
    closeModal,
    onSubmitSuccess,
    itemId: registroId,
    semana: selectedSemana,
  } = useModalMarcacion(setShouldFetch);

  const handleEstadisticPage = () => {
    navigateTo("./estadisticas/asistenciaDocente");
  };

  const handleAsistenciaDocenteReportePage = () => {
    navigateTo("/paginas/horario/reportes");
  };

  return (
    <AuthGuard>
      <div className="min-h-screen bg-gray-50 p-8">
        <div className="max-w-[72rem] mx-auto bg-white shadow-lg rounded-lg p-6">
          <div className="mb-6">
            <BackToDashboard />
          </div>
          <div className="flex justify-between items-center mb-8 border-b pb-4">
            <h1 className="text-3xl font-semibold text-gray-800">
              Gestión de Asistencia Docente
            </h1>
            <div className="flex gap-2">
              <button
                onClick={handleAsistenciaDocenteReportePage}
                className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 shadow transition duration-300 flex gap-2 justify-center items-center"
              >
                <FileText className="w-5 h-5" />
                Ir a reportes
              </button>
              <button
                onClick={handleEstadisticPage}
                className="bg-purple-500 text-white px-4 py-2 rounded-lg hover:bg-purple-600 shadow transition duration-300 flex gap-2 justify-center items-center"
              >
                <ChartArea className="w-5 h-5" />
                Ver Estadisticas
              </button>
            </div>
          </div>
          <Modal
            isOpen={isModalOpen}
            onClose={closeModal}
            title="Agregar Justificación"
          >
            <AsistenciaDocenteForm
              registroId={registroId}
              selectedSemana={selectedSemana}
              onJustificacionChange={handleChange}
              onSubmitSuccess={onSubmitSuccess}
            />
          </Modal>

          <div className="flex flex-col gap-6">
            <RegistroAsistenciaDocenteList
              shouldRefresh={shouldFetch}
              onAsistenciaDocenteChange={handleChange}
              isModalOpen={isModalOpen}
            />
          </div>
        </div>
      </div>
    </AuthGuard>
  );
}
