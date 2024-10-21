export default function SkeletonDelegadoList() {
  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Lista de Delegados</h2>

      <div className="overflow-x-auto">
        <table className="min-w-full bg-white">
          <thead className="bg-gray-200 text-gray-600 uppercase text-sm leading-normal">
            <tr>
              <th className="py-3 px-6 text-left">Nombre</th>
              <th className="py-3 px-6 text-left">DNI</th>
              <th className="py-3 px-6 text-left">Teléfono</th>
              <th className="py-3 px-6 text-left">Email</th>
              <th className="py-3 px-6 text-center">Acciones</th>
            </tr>
          </thead>
          <tbody className="text-gray-600 text-sm font-light">
            {/* Aquí irían los datos de los delegados */}
            <tr className="border-b border-gray-200 hover:bg-gray-100">
              <td className="py-3 px-6 text-left">
                {/* Nombre del delegado */}
              </td>
              <td className="py-3 px-6 text-left">{/* DNI del delegado */}</td>
              <td className="py-3 px-6 text-left">
                {/* Teléfono del delegado */}
              </td>
              <td className="py-3 px-6 text-left">
                {/* Email del delegado */}
              </td>
              <td className="py-3 px-6 text-center">
                <div className="flex item-center justify-center space-x-4">
                  {/* Botón Editar */}
                  <button className="bg-blue-500 text-white px-2 py-1 rounded hover:bg-blue-600">
                    Editar
                  </button>
                  {/* Botón Eliminar */}
                  <button className="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600">
                    Eliminar
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
