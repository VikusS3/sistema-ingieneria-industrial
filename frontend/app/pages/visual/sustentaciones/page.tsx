import CalendarioPublic from "./CalendarioPublic";

export default function Page() {
  return (
    <div className="p-5 bg-slate-50/80 w-full ">
      <h1
        className="text-center text-4xl mb-4 font-extrabold
        text-indigo-600 animate-bounce drop-shadow-lg"
      >
        Próximas Sustentaciones
      </h1>
      <div
        className="
        border-2 border-gray-200 rounded-lg shadow-lg
      "
      >
        <CalendarioPublic shouldRefresh={false} />;
      </div>
    </div>
  );
}
