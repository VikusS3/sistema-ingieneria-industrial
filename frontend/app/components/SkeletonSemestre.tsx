export default function SkeletonSemestre() {
  return (
    <div className="container mx-auto p-4">
      <h2 className="text-2xl font-bold mb-6 text-center">
        Lista de Semestres
      </h2>
      <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {/* Skeleton Loading */}
        {Array.from({ length: 6 }).map((_, index) => (
          <li
            key={index}
            className="bg-white shadow-md rounded-lg p-6 animate-pulse"
          >
            <article className="flex flex-col justify-between h-full">
              <div>
                <div className="h-6 bg-gray-200 rounded mb-2"></div>
                <div className="h-4 bg-gray-200 rounded mb-4"></div>
                <div className="h-4 bg-gray-200 rounded mb-4"></div>
              </div>
              <div className="mt-4 flex justify-between">
                <div className="w-1/2 h-10 bg-gray-200 rounded"></div>
                <div className="w-1/2 h-10 bg-gray-200 rounded"></div>
              </div>
            </article>
          </li>
        ))}
      </ul>
    </div>
  );
}
