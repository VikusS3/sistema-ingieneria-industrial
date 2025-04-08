export default function SkeletonUser() {
  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Lista de Usuarios</h2>
      <table className="table-auto w-full border-collapse border border-gray-300">
        <thead>
          <tr>
            <th className="border border-gray-300 px-4 py-2">Nombre</th>
            <th className="border border-gray-300 px-4 py-2">Apellido</th>
            <th className="border border-gray-300 px-4 py-2">Correo</th>
            <th className="border border-gray-300 px-4 py-2">Dni</th>
            <th className="border border-gray-300 px-4 py-2">Estado</th>
            <th className="border border-gray-300 px-4 py-2">Rol</th>
            <th className="border border-gray-300 px-4 py-2">Acciones</th>
          </tr>
        </thead>
        <tbody>
          {Array(4) // Número de placeholders (skeletons) que quieres mostrar
            .fill("")
            .map((_, index) => (
              <tr key={index} className="animate-pulse">
                <td className="border border-gray-300 px-4 py-2">
                  <div className="h-6 bg-gray-300 rounded w-32"></div>
                </td>
                <td className="border border-gray-300 px-4 py-2">
                  <div className="h-4 bg-gray-300 rounded w-24"></div>
                </td>
                <td className="border border-gray-300 px-4 py-2">
                  <div className="h-6 bg-gray-300 rounded w-32"></div>
                </td>
                <td className="border border-gray-300 px-4 py-2">
                  <div className="h-6 bg-gray-300 rounded w-32"></div>
                </td>
                <td className="border border-gray-300 px-4 py-2">
                  <div className="h-6 bg-gray-300 rounded w-32"></div>
                </td>
                <td className="border border-gray-300 px-4 py-2">
                  <div className="h-6 bg-gray-300 rounded w-32"></div>
                </td>
                <td className="border border-gray-300 px-4 py-2">
                  <div className="flex space-x-4">
                    <div className="bg-blue-300 text-transparent px-4 py-2 rounded w-16"></div>
                    <div className="bg-red-300 text-transparent px-4 py-2 rounded w-16"></div>
                  </div>
                </td>
              </tr>
            ))}
        </tbody>
      </table>
    </div>
  );
}
