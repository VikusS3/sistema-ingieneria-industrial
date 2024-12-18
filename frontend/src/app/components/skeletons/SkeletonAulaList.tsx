export default function SkeletonAulaList() {
  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Lista de Aulas</h2>
      <ul className="flex flex-row gap-10 justify-center items-center">
        {Array(3) // Número de placeholders (skeletons) que quieres mostrar
          .fill("")
          .map((_, index) => (
            <li
              key={index}
              className="p-4 bg-white shadow-xl rounded mb-2 animate-pulse"
            >
              <article className="flex flex-col justify-center items-center">
                {/* Skeleton para el título */}
                <div className="h-6 bg-gray-300 rounded w-32 mb-2"></div>

                {/* Skeleton para la capacidad */}
                <div className="h-4 bg-gray-300 rounded w-24 mb-4"></div>

                {/* Skeleton para los botones */}
                <div className="mt-2 flex space-x-4">
                  <div className="bg-blue-300 text-transparent px-4 py-2 rounded w-16"></div>
                  <div className="bg-red-300 text-transparent px-4 py-2 rounded w-16"></div>
                </div>
              </article>
            </li>
          ))}
      </ul>
    </div>
  );
}
