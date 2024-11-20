"use client";
import { useCallback } from "react";
import { EmblaOptionsType, EmblaCarouselType } from "embla-carousel";
import Autoplay from "embla-carousel-autoplay";
import useEmblaCarousel from "embla-carousel-react";
import { useEventosPublic } from "@/app/hooks/Eventos/useEventosPublic";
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

  if (loading) return <p>Cargando...</p>;
  return (
    <div>
      {/* Carrusel principal */}
      <div className="overflow-hidden rounded-lg " ref={emblaRef}>
        <div className="flex">
          {eventos.map((evento) => (
            <div
              key={evento.id_evento}
              className="flex-[0_0_100%] px-4 " // Flex item con ancho completo en móvil, 50% en sm, 33.33% en md, 25% en lg
            >
              <div className="bg-white rounded-lg shadow-lg p-6 transition-transform transform hover:scale-105 text-center">
                <h2 className="text-2xl font-bold mb-2 text-gray-800">
                  {evento.nombre}
                </h2>

                <div className="text-gray-800">
                  <p className="mb-1">
                    <strong>Lugar:</strong> {evento.lugar}
                  </p>
                  <p className="mb-1">
                    <strong>Día:</strong> {evento.dia}
                  </p>
                  <p>
                    <strong>Hora:</strong> {evento.hora}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Botones de control */}
      <div className="w-full flex justify-center gap-5 mt-5 px-4">
        <PrevButton
          onClick={onPrevButtonClick}
          disabled={prevBtnDisabled}
          className="bg-blue-500 text-white p-2 rounded-full hover:bg-blue-600"
        />
        <NextButton
          onClick={onNextButtonClick}
          disabled={nextBtnDisabled}
          className="bg-blue-500 text-white p-2 rounded-full hover:bg-blue-600"
        />
      </div>
    </div>
  );
}
