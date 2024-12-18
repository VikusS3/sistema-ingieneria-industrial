const SkeletonTableEventos = () => {
  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Lista de Eventos</h2>

      <table className="min-w-full bg-white border border-gray-300 rounded-lg shadow-md">
        <thead className="bg-purple-900 text-white uppercase text-sm leading-normal">
          <tr>
            <th className="py-3 px-6 text-left">Tipo</th>
            <th className="py-3 px-6 text-left">Nombre</th>
            <th className="py-3 px-6 text-left">Fecha</th>
            <th className="py-3 px-6 text-left">Hora</th>
            <th className="py-3 px-6 text-left">Lugar</th>
            <th className="py-3 px-6 text-left">Descripción</th>
            <th className="py-3 px-6 text-left">Ponentes</th>
            <th className="py-3 px-6 text-center">Acciones</th>
          </tr>
        </thead>
        <tbody className="text-gray-600 text-sm font-light">
          {Array.from({ length: 5 }).map((_, index) => (
            <tr key={index} className="border-b border-gray-300">
              <td className="py-3 px-6">
                <div className="bg-gray-300 h-4 rounded-md w-24 animate-pulse"></div>
              </td>
              <td className="py-3 px-6">
                <div className="bg-gray-300 h-4 rounded-md w-32 animate-pulse"></div>
              </td>
              <td className="py-3 px-6">
                <div className="bg-gray-300 h-4 rounded-md w-20 animate-pulse"></div>
              </td>
              <td className="py-3 px-6">
                <div className="bg-gray-300 h-4 rounded-md w-16 animate-pulse"></div>
              </td>
              <td className="py-3 px-6">
                <div className="bg-gray-300 h-4 rounded-md w-28 animate-pulse"></div>
              </td>
              <td className="py-3 px-6">
                <div className="bg-gray-300 h-4 rounded-md w-40 animate-pulse"></div>
              </td>
              <td className="py-3 px-6">
                <div className="bg-gray-300 h-4 rounded-md w-32 animate-pulse"></div>
              </td>
              <td className="py-3 px-6 text-center">
                <div className="bg-gray-300 h-8 rounded-md w-20 animate-pulse"></div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default SkeletonTableEventos;
