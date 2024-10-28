import HorarioList from "../horario/HorarioList";

export default function Page() {
  return (
    <div className="min-h-screen bg-gray-200 p-8 ">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col gap-4">
          {/* <HorarioList
          shouldRefresh={shouldFetch}
          onHorarioChange={handleChange}
          isModalOpen={isModalOpen}
        /> */}
          horario libre
        </div>
      </div>
    </div>
  );
}
