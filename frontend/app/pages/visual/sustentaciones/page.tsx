import CalendarioPublic from "./CalendarioPublic";

export default function Page() {
  return (
    <div className="p-5 bg-slate-50/80 w-full ">
      <h1
        className="text-center text-3xl mb-2 font-bold
        text-blue-500"
      >
        Proximas sustentaciones
      </h1>
      <CalendarioPublic shouldRefresh={false} />;
    </div>
  );
}
