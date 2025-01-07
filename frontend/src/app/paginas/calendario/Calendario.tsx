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
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-4 text-center">
        Calendario de Sustentaciones de Tesis -{" "}
        {new Date().getFullYear().toString()}
      </h1>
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
          backgroundColor: "#3182ce",
          borderColor: "#3182ce",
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
        viewClassNames={["bg-white"]}
        eventClick={(info) => {
          handleClickedSustentacion(info.event.extendedProps.id);
        }}
        eventContent={(arg) => (
          <div
            style={{
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",
            }}
          >
            <strong>{arg.event.title}</strong>
            <p>{arg.event.extendedProps.hora}</p>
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

      <ModalCalendar
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Detalles de la sustentación"
      >
        {selectedSustentacion && (
          <div className="">
            <h3 className="text-xl font-semibold mb-2">
              Tema:{" "}
              <span className="font-normal">
                {
                  sustentaciones.find(
                    (s) => s.id_sustentacion === selectedSustentacion
                  )?.nombre_tesis
                }
              </span>
            </h3>
            <p className="mb-1">
              <strong>Sustentador:</strong>{" "}
              {
                sustentaciones.find(
                  (s) => s.id_sustentacion === selectedSustentacion
                )?.nombre_sustentador
              }
            </p>
            <p className="mb-1">
              <strong>Grado a Obtener:</strong>{" "}
              {
                sustentaciones.find(
                  (s) => s.id_sustentacion === selectedSustentacion
                )?.grado_sustentar
              }
            </p>
            <p className="mb-1">
              <strong>Mención:</strong>{" "}
              {
                sustentaciones.find(
                  (s) => s.id_sustentacion === selectedSustentacion
                )?.mencion
              }
            </p>
            <p className="mb-1">
              <strong>Lugar:</strong>{" "}
              {
                sustentaciones.find(
                  (s) => s.id_sustentacion === selectedSustentacion
                )?.lugar
              }
            </p>
            <p className="mb-1">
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
