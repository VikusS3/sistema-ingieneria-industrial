export default function SkeletonFormularios() {
  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Lista de Formularios</h2>

      <ul className="flex flex-row gap-10 justify-center items-center">
        {Array(3) // Puedes cambiar el número de skeletons visibles según tus necesidades
          .fill("")
          .map((_, index) => (
            <li
              key={index}
              className="p-4 bg-white shadow-xl rounded mb-2 animate-pulse"
            >
              <article className="flex flex-col justify-center items-center">
                {/* Código */}
                <div className="h-4 bg-gray-300 rounded w-16 mb-2"></div>
                <div className="h-6 bg-gray-300 rounded w-32 mb-2"></div>
                <div className="h-4 bg-gray-300 rounded w-24 mb-4"></div>

                {/* Botones */}
                <div className="mt-2 flex space-x-4">
                  <div className="bg-blue-300 text-transparent px-2 py-1 rounded w-16"></div>
                  <div className="bg-red-300 text-transparent px-2 py-1 rounded w-16"></div>
                </div>
              </article>
            </li>
          ))}
      </ul>
    </div>
  );
}
