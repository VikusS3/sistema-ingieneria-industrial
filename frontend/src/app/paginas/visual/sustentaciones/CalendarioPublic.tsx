"use client";

import FullCalendar from "@fullcalendar/react";
import { ModalCalendar } from "@/src/app/components/modals/ModalCalendar";
import dayGridPlugin from "@fullcalendar/daygrid";
import timeGridPlugin from "@fullcalendar/timegrid";
import { useState } from "react";
import { useSustentacionesPublic } from "@/src/app/hooks/Sustentaciones/useSustentacionesPublic";

export default function CalendarioPublic({
  shouldRefresh,
}: {
  shouldRefresh: boolean;
}) {
  const { sustentaciones } = useSustentacionesPublic(shouldRefresh);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedSustentacion, setSelectedSustentacion] = useState<
    number | null
  >(null);

  const handleClickedSustentacion = (id: number) => {
    setSelectedSustentacion(id);
    setIsModalOpen(true);
  };
  return (
    <div className="w-full p-4 md:p-6 lg:p-8 ">
      <FullCalendar
        plugins={[dayGridPlugin, timeGridPlugin]}
        initialView={
          typeof window !== "undefined" && window.innerWidth < 768
            ? "timeGridWeek"
            : "dayGridMonth"
        }
        events={sustentaciones.map((sustentacion) => ({
          title: sustentacion.nombre_sustentador,
          start: `${sustentacion.dia}T${sustentacion.hora}`,
          extendedProps: {
            id: sustentacion.id_sustentacion,
            tema: sustentacion.nombre_tesis,
            lugar: sustentacion.lugar,
          },
          display: "block",
          backgroundColor: "#3182ce",
        }))}
        headerToolbar={{
          left: "prev,next today",
          center: "title",
          right: "dayGridMonth,timeGridWeek,timeGridDay",
        }}
        buttonText={{
          today: "Hoy",
          month: "Mes",
          week: "Sem",
          day: "Día",
        }}
        locale="es"
        viewClassNames={["bg-white"]}
        eventClick={(info) => {
          handleClickedSustentacion(info.event.extendedProps.id);
        }}
        height={"700px"}
        contentHeight={"700px"}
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
          <div className="text-sm md:text-base lg:text-lg">
            <h3 className="text-lg md:text-xl font-semibold mb-2">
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
              <strong>Grado Sustentar:</strong>{" "}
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
