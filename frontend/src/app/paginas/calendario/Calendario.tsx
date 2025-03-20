"use client";
import { useSustentaciones } from "@/src/app/hooks/Sustentaciones/useSustentaciones";
import FullCalendar from "@fullcalendar/react";
import { ModalCalendar } from "@/src/app/components/modals/ModalCalendar";
import dayGridPlugin from "@fullcalendar/daygrid";
import timeGridPlugin from "@fullcalendar/timegrid";
import { useState } from "react";

export default function Calendario({
  shouldRefresh,
}: {
  shouldRefresh: boolean;
}) {
  const { sustentaciones } = useSustentaciones(shouldRefresh);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedSustentacion, setSelectedSustentacion] = useState<
    number | null
  >(null);

  const handleClickedSustentacion = (id: number) => {
    setSelectedSustentacion(id);
    setIsModalOpen(true);
  };
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 to-white py-10 px-4">
      <div className="max-w-7xl mx-auto bg-white p-8 rounded-2xl shadow-xl">
        <h1 className="text-4xl font-bold text-center text-gray-800 mb-8">
          Calendario de Sustentaciones de Tesis - {new Date().getFullYear()}
        </h1>

        <div className="bg-gray-50 p-4 rounded-xl shadow-md">
          <FullCalendar
            plugins={[dayGridPlugin, timeGridPlugin]}
            initialView="dayGridMonth"
            events={sustentaciones.map((sustentacion) => ({
              title: sustentacion.nombre_sustentador,
              start: `${sustentacion.dia}T${sustentacion.hora}`,
              extendedProps: {
                id: sustentacion.id_sustentacion,
                tema: sustentacion.nombre_tesis,
                lugar: sustentacion.lugar,
                hora: sustentacion.hora,
              },
              display: "block",
              backgroundColor: "#3b82f6", // azul-500
              borderColor: "#3b82f6",
            }))}
            headerToolbar={{
              left: "prev,next today",
              center: "title",
              right: "dayGridMonth,timeGridWeek,timeGridDay",
            }}
            buttonText={{
              today: "Hoy",
              month: "Mes",
              week: "Semana",
              day: "Día",
            }}
            locale="es"
            viewClassNames={["rounded-lg"]}
            eventClick={(info) => {
              handleClickedSustentacion(info.event.extendedProps.id);
            }}
            eventContent={(arg) => (
              <div className="p-1">
                <strong className="block text-sm truncate">
                  {arg.event.title}
                </strong>
                <span className="text-xs text-white">
                  {arg.event.extendedProps.hora}
                </span>
              </div>
            )}
            slotLabelFormat={{
              hour: "numeric",
              minute: "2-digit",
              omitZeroMinute: false,
              meridiem: "short",
              hour12: true,
            }}
          />
        </div>
      </div>

      <ModalCalendar
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Detalles de la sustentación"
      >
        {selectedSustentacion && (
          <div className="space-y-2">
            <h3 className="text-xl font-semibold text-gray-700">
              Tema:{" "}
              <span className="font-normal text-gray-600">
                {
                  sustentaciones.find(
                    (s) => s.id_sustentacion === selectedSustentacion
                  )?.nombre_tesis
                }
              </span>
            </h3>
            <p>
              <strong>Sustentador:</strong>{" "}
              {
                sustentaciones.find(
                  (s) => s.id_sustentacion === selectedSustentacion
                )?.nombre_sustentador
              }
            </p>
            <p>
              <strong>Grado a Obtener:</strong>{" "}
              {
                sustentaciones.find(
                  (s) => s.id_sustentacion === selectedSustentacion
                )?.grado_sustentar
              }
            </p>
            <p>
              <strong>Mención:</strong>{" "}
              {
                sustentaciones.find(
                  (s) => s.id_sustentacion === selectedSustentacion
                )?.mencion
              }
            </p>
            <p>
              <strong>Lugar:</strong>{" "}
              {
                sustentaciones.find(
                  (s) => s.id_sustentacion === selectedSustentacion
                )?.lugar
              }
            </p>
            <p>
              <strong>Hora:</strong>{" "}
              {
                sustentaciones.find(
                  (s) => s.id_sustentacion === selectedSustentacion
                )?.hora
              }
            </p>
          </div>
        )}
      </ModalCalendar>
    </div>
  );
}
