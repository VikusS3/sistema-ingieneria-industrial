"use client";
import { useEventos } from "@/src/app/hooks/Eventos/useEventos";
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import timeGridPlugin from "@fullcalendar/timegrid";
import { ModalCalendar } from "@/src/app/components/modals/ModalCalendar";
import { useState } from "react";

export default function CalendarioEventos({
  shouldRefresh,
}: {
  shouldRefresh: boolean;
}) {
  const { eventos } = useEventos(shouldRefresh);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedEvento, setSelectedEvento] = useState<number | null>(null);

  const handleClickedEvento = (id: number) => {
    setSelectedEvento(id);
    setIsModalOpen(true);
  };
  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-4 text-center">
        Calendario de Eventos - {new Date().getFullYear().toString()}
      </h1>
      <FullCalendar
        plugins={[dayGridPlugin, timeGridPlugin]}
        initialView="dayGridMonth"
        events={eventos.map((evento) => ({
          title: evento.nombre,
          start: `${evento.dia}T${evento.hora}`,
          extendedProps: {
            id: evento.id_evento,
            lugar: evento.lugar,
            hora: evento.hora,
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
        titleFormat={{
          year: "numeric",
          month: "long", // Muestra el nombre completo del mes en mayúscula inicial
        }}
        viewClassNames={["bg-white"]}
        eventClick={(info) => {
          handleClickedEvento(info.event.extendedProps.id);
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
      ;
      <ModalCalendar
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Detalles del evento"
      >
        {selectedEvento && (
          <div>
            <div className="p-4 bg-gray-100 rounded-lg ">
              <h2 className="text-xl font-bold mb-2">
                {
                  eventos.find((evento) => evento.id_evento === selectedEvento)
                    ?.nombre
                }
              </h2>
              <p className="mb-1">
                <strong>Tipo de Evento:</strong>{" "}
                {
                  eventos.find((evento) => evento.id_evento === selectedEvento)
                    ?.tipo
                }
              </p>
              <p className="mb-1">
                <strong>Ponentes:</strong>{" "}
                {
                  eventos.find((evento) => evento.id_evento === selectedEvento)
                    ?.ponentes
                }
              </p>
              <p className="mb-1">
                <strong>Lugar:</strong>{" "}
                {
                  eventos.find((evento) => evento.id_evento === selectedEvento)
                    ?.lugar
                }
              </p>
              <p className="mb-1">
                <strong>Hora:</strong>{" "}
                {
                  eventos.find((evento) => evento.id_evento === selectedEvento)
                    ?.hora
                }
              </p>
            </div>
          </div>
        )}
      </ModalCalendar>
    </div>
  );
}
