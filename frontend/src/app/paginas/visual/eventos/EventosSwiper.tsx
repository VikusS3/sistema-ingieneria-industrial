"use client";
import { useCallback } from "react";
import { EmblaOptionsType, EmblaCarouselType } from "embla-carousel";
import Autoplay from "embla-carousel-autoplay";
import useEmblaCarousel from "embla-carousel-react";
import { useEventosPublic } from "@/src/app/hooks/Eventos/useEventosPublic";
import {
  PrevButton,
  NextButton,
  usePrevNextButtons,
} from "./EventoSwiperButons";

export default function EventosSwiper() {
  const { eventos, loading } = useEventosPublic(true);

  const options: EmblaOptionsType = {
    loop: true,
  };

  const [emblaRef, emblaApi] = useEmblaCarousel(options, [Autoplay()]);

  const onNavButtonClick = useCallback((emblaApi: EmblaCarouselType) => {
    const autoplay = emblaApi?.plugins()?.autoplay;
    if (!autoplay) return;
    //cuanto tiempo se muestra cada slide
    autoplay.options = { ...autoplay.options, delay: 5000 };
    const resetOrStop =
      autoplay.options.stopOnInteraction === false
        ? autoplay.reset
        : autoplay.stop;

    resetOrStop();
  }, []);

  const {
    prevBtnDisabled,
    nextBtnDisabled,
    onPrevButtonClick,
    onNextButtonClick,
  } = usePrevNextButtons(emblaApi, onNavButtonClick);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-blue-500 border-solid"></div>
        <p className="ml-4 text-white text-lg">Cargando...</p>
      </div>
    );
  }
  return (
    <div>
      {/* Carrusel principal */}
      <div className="overflow-hidden rounded-lg " ref={emblaRef}>
        <div className="flex">
          {eventos.length > 0 ? (
            eventos.map((evento) => (
              <div
                key={evento.id_evento}
                className="flex-[0_0_100%] px-4 " // Flex item con ancho completo en móvil, 50% en sm, 33.33% en md, 25% en lg
              >
                <div className="bg-zinc-900/95 border-2 border-white border-dashed rounded-lg shadow-lg p-6  text-center">
                  <h2 className="text-2xl font-bold mb-2 text-white">
                    {evento.nombre}
                  </h2>

                  <div className="text-zinc-200/90">
                    <p className="mb-1">
                      <strong>Ponentes:</strong> {evento.ponentes}
                    </p>
                    <p className="mb-1">
                      <strong>Lugar:</strong> {evento.lugar}
                    </p>
                    <p className="mb-1 text-orange-500">
                      <strong>Día:</strong>{" "}
                      {new Date(evento.dia).toLocaleDateString()}
                    </p>
                    <p>
                      <strong>Hora:</strong> {evento.hora}
                    </p>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="flex-[0_0_100%] px-4">
              <div className="bg-zinc-900/95 border-2 border-white border-dashed rounded-lg shadow-lg p-6 text-center">
                <h2 className="text-2xl font-bold mb-2 text-white">
                  No hay eventos disponibles
                </h2>
                <p className="text-zinc-200/90">Por favor, vuelva más tarde.</p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Botones de control */}
      <div className="w-full flex justify-center gap-5 mt-5 px-4">
        <PrevButton
          onClick={onPrevButtonClick}
          disabled={prevBtnDisabled}
          className="bg-black text-white p-2 rounded-full hover:bg-blue-600 border border-white"
        />
        <NextButton
          onClick={onNextButtonClick}
          disabled={nextBtnDisabled}
          className="bg-black text-white p-2 rounded-full hover:bg-blue-600 border border-white"
        />
      </div>
    </div>
  );
}
