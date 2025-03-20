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
    <div className="container mx-auto p-6">
      <h1 className="text-4xl font-bold mb-6 text-center text-gray-800">
        Calendario de Eventos - {new Date().getFullYear().toString()}
      </h1>
      <div className="bg-white rounded-2xl shadow-xl p-4">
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
            backgroundColor: "#0ea5e9", // Azul más vibrante
            borderColor: "#0ea5e9",
            textColor: "#fff",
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
            month: "long",
          }}
          viewClassNames={["bg-white rounded-lg"]}
          eventClick={(info) => {
            handleClickedEvento(info.event.extendedProps.id);
          }}
          eventContent={(arg) => (
            <div className="flex flex-col">
              <span className="font-semibold text-sm truncate">
                {arg.event.title}
              </span>
              <span className="text-xs text-gray-200">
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
          height="auto"
        />
      </div>

      <ModalCalendar
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Detalles del evento"
      >
        {selectedEvento && (
          <div className="p-4 space-y-2">
            <h2 className="text-2xl font-bold text-center text-gray-800 mb-4">
              {
                eventos.find((evento) => evento.id_evento === selectedEvento)
                  ?.nombre
              }
            </h2>
            <div className="bg-gray-50 p-4 rounded-xl shadow-inner space-y-2">
              <p>
                <span className="font-semibold">Tipo de Evento:</span>{" "}
                {
                  eventos.find((evento) => evento.id_evento === selectedEvento)
                    ?.tipo
                }
              </p>
              <p>
                <span className="font-semibold">Ponentes:</span>{" "}
                {
                  eventos.find((evento) => evento.id_evento === selectedEvento)
                    ?.ponentes
                }
              </p>
              <p>
                <span className="font-semibold">Lugar:</span>{" "}
                {
                  eventos.find((evento) => evento.id_evento === selectedEvento)
                    ?.lugar
                }
              </p>
              <p>
                <span className="font-semibold">Hora:</span>{" "}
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
