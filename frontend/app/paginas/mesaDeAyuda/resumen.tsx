"use client";
import { useRouter } from "next/router";

const Resumen = () => {
  const router = useRouter();
  const { data } = router.query;

  if (!data) return <p>No hay datos para mostrar.</p>;

  const solicitud = JSON.parse(data as string);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100">
      <div className="bg-white p-5 rounded-lg shadow-md max-w-lg">
        <h1 className="text-2xl font-bold text-gray-800 mb-4">
          Resumen de la Solicitud
        </h1>
        <div className="space-y-2">
          <p>
            <strong>Nombre:</strong> {solicitud.nombres_apellidos}
          </p>
          <p>
            <strong>Correo:</strong> {solicitud.correo}
          </p>
          <p>
            <strong>Número de Celular:</strong> {solicitud.numero_celular}
          </p>
          <p>
            <strong>Tipo de Usuario:</strong> {solicitud.tipo_usuario}
          </p>
          <p>
            <strong>Tema:</strong> {solicitud.tema}
          </p>
          <p>
            <strong>Descripción:</strong> {solicitud.descripcion}
          </p>
          <p>
            <strong>Prioridad:</strong> {solicitud.prioridad}
          </p>
        </div>
        <button
          onClick={() => router.push("/")}
          className="mt-4 bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600"
        >
          Volver al inicio
        </button>
      </div>
    </div>
  );
};

export default Resumen;
