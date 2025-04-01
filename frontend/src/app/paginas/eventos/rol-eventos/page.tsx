"use client";
import { useState } from "react";
import EventoList from "./EventoList";
import { EventoForm } from "./EventoForm";
import Modal from "@/src/app/components/modals/Modal";
import useModal from "@/src/app/hooks/Modal/useModal";
import AuthGuard from "@/src/app/components/ui/AuthGuard";
import { useNavigateTo } from "@/src/app/utils/navigationUtils";
import { ChartArea } from "lucide-react";
import { BackToDashboardEventos } from "@/src/app/components/backButtons/BackToDashboardEventos";

export default function Page() {
  const [shouldFetch, setShouldFetch] = useState(false);
  const { navigateTo } = useNavigateTo();
  const {
    isModalOpen,
    handleChange,
    openModal,
    closeModal,
    onSubmitSuccess,
    itemId: eventoId,
  } = useModal(setShouldFetch);

  const handleEstadisticPage = () => {
    navigateTo("./estadisticas/eventos");
  };

  return (
    <AuthGuard>
      <div className="min-h-screen bg-gray-50 p-8">
        <div className="max-w-[76rem] mx-auto bg-white shadow-lg rounded-lg p-6">
          <div className="mb-8">
            <BackToDashboardEventos />
          </div>
          <div className="flex justify-between items-center mb-8 border-b pb-4">
            <h1 className="text-3xl font-semibold text-gray-800">
              Gestión de Eventos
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
                Agregar Evento
              </button>
            </div>
          </div>

          <Modal
            isOpen={isModalOpen}
            onClose={closeModal}
            title="Registrar/Editar Evento"
          >
            <EventoForm
              eventoId={eventoId}
              onEventoChange={handleChange}
              onSubmitSuccess={onSubmitSuccess}
            />
          </Modal>
          <EventoList
            shouldRefresh={shouldFetch}
            onEventoChange={handleChange}
            isModalOpen={isModalOpen}
          />
        </div>
      </div>
    </AuthGuard>
  );
}
