"use client";
import EventosSwiper from "./EventosSwiper";

export default function Page() {
  return (
    <div className="p-5 bg-slate-50/80 w-full min-h-screen flex justify-center items-center flex-col">
      <h1
        className="text-center text-4xl mb-4 font-extrabold
        text-indigo-600 animate-bounce drop-shadow-lg"
      >
        Próximos Eventos
      </h1>
      <div
        className=" w-auto flex justify-center gap-5 mt-5 px-4
      "
      >
        <EventosSwiper />
      </div>
    </div>
  );
}
