export default function SkeletonCursos() {
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full bg-white">
        <thead className="bg-gray-200 text-gray-600 uppercase text-sm leading-normal">
          <tr>
            <th className="py-3 px-6 text-left">Nombre</th>
            <th className="py-3 px-6 text-left">Ciclo</th>
            <th className="py-3 px-6 text-left">Sección</th>
            <th className="py-3 px-6 text-left">Creditaje</th>
            <th className="py-3 px-6 text-left">Programa</th>
            <th className="py-3 px-6 text-left">Delegado</th>
            <th className="py-3 px-6 text-center">Acciones</th>
          </tr>
        </thead>
        <tbody className="text-gray-600 text-sm font-light">
          {Array.from({ length: 5 }).map((_, index) => (
            <tr key={index} className="border-b border-gray-200">
              <td className="py-3 px-6 text-left">
                <div className="animate-pulse bg-gray-300 h-4 w-1/2 rounded"></div>
              </td>
              <td className="py-3 px-6 text-left">
                <div className="animate-pulse bg-gray-300 h-4 w-1/2 rounded"></div>
              </td>
              <td className="py-3 px-6 text-left">
                <div className="animate-pulse bg-gray-300 h-4 w-1/2 rounded"></div>
              </td>
              <td className="py-3 px-6 text-left">
                <div className="animate-pulse bg-gray-300 h-4 w-1/2 rounded"></div>
              </td>
              <td className="py-3 px-6 text-left">
                <div className="animate-pulse bg-gray-300 h-4 w-1/2 rounded"></div>
              </td>
              <td className="py-3 px-6 text-center">
                <div className="animate-pulse bg-gray-300 h-4 w-1/2 rounded"></div>
              </td>
              <td className="py-3 px-6 text-center">
                <div className="flex items-center justify-center space-x-4">
                  <div className="animate-pulse bg-gray-300 h-8 w-16 rounded"></div>
                  <div className="animate-pulse bg-gray-300 h-8 w-16 rounded"></div>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
