export const SkeletonNotas = () => {
  return (
    <div className="bg-zinc-100 rounded-lg shadow-xl p-6">
      {/* Encabezado Skeleton */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <div className="h-8 w-64 bg-zinc-300 rounded-md animate-pulse mb-2"></div>
          <div className="h-4 w-48 bg-zinc-300 rounded-md animate-pulse"></div>
        </div>
        <div className="h-10 w-32 bg-zinc-300 rounded-lg animate-pulse"></div>
      </div>

      {/* Tabla Skeleton */}
      <div className="overflow-x-auto rounded-lg border border-zinc-300 bg-white shadow">
        <table className="min-w-full divide-y divide-zinc-300">
          <thead className="bg-zinc-100">
            <tr>
              {[
                "Código",
                "Nombre",
                "Nota 1",
                "Nota 2",
                "Nota 3",
                "Promedio",
                "Promedio (letras)",
                "Acción",
              ].map((header) => (
                <th
                  key={header}
                  className="px-6 py-3 text-left text-xs font-medium text-zinc-500 uppercase tracking-wider"
                >
                  <div className="h-4 bg-zinc-300 rounded-md animate-pulse w-3/4"></div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-300">
            {[...Array(5)].map((_, index) => (
              <tr key={index} className="hover:bg-zinc-50">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="h-4 bg-zinc-300 rounded-md animate-pulse w-16"></div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="h-4 bg-zinc-300 rounded-md animate-pulse w-48"></div>
                </td>
                {[...Array(3)].map((_, i) => (
                  <td
                    key={i}
                    className="px-6 py-4 whitespace-nowrap text-center"
                  >
                    <div className="h-8 bg-zinc-300 rounded-md animate-pulse w-16 mx-auto"></div>
                  </td>
                ))}
                <td className="px-6 py-4 whitespace-nowrap text-center">
                  <div className="h-6 bg-zinc-300 rounded-full animate-pulse w-10 mx-auto"></div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-center">
                  <div className="h-4 bg-zinc-300 rounded-md animate-pulse w-20 mx-auto"></div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-right">
                  <div className="h-8 bg-zinc-300 rounded-md animate-pulse w-24 ml-auto"></div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
