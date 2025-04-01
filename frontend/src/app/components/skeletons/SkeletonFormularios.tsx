export default function SkeletonFormularios() {
  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Lista de Formularios</h2>

      <table className="table-auto w-full border-collapse border border-gray-300">
        <thead>
          <tr>
            <th className="border border-gray-300 px-4 py-2">Nombre</th>
            <th className="border border-gray-300 px-4 py-2">Descripción</th>
            <th className="border border-gray-300 px-4 py-2">Acciones</th>
          </tr>
        </thead>
        <tbody>
          {Array(3) // Puedes cambiar el número de skeletons visibles según tus necesidades
            .fill("")
            .map((_, index) => (
              <tr key={index} className="animate-pulse">
                <td className="border border-gray-300 px-4 py-2">
                  <div className="h-4 bg-gray-300 rounded w-32"></div>
                </td>
                <td className="border border-gray-300 px-4 py-2">
                  <div className="h-4 bg-gray-300 rounded w-48"></div>
                </td>
                <td className="border border-gray-300 px-4 py-2">
                  <div className="flex space-x-4 justify-center">
                    <div className="bg-blue-300 text-transparent px-2 py-1 rounded w-16"></div>
                    <div className="bg-red-300 text-transparent px-2 py-1 rounded w-16"></div>
                  </div>
                </td>
              </tr>
            ))}
        </tbody>
      </table>
    </div>
  );
}
