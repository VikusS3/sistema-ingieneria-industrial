import { Formulario } from "../../types/Formulario";
import { useRouter } from "next/navigation";

export default function FormularioListComponent({
  formulario,
}: {
  formulario: Formulario;
}) {
  const router = useRouter();
  return (
    <div
      key={formulario.id}
      className="bg-white rounded-lg shadow-md p-6 border border-gray-200  col-start-2 "
    >
      <h2 className="text-2xl font-semibold text-gray-700 mb-4">
        {formulario.nombre}
      </h2>
      <p className="text-gray-600 mb-6">{formulario.descripcion}</p>
      <button
        className={`w-full ${
          formulario.estado
            ? "bg-blue-600 hover:bg-blue-700"
            : "bg-gray-400 cursor-not-allowed"
        } text-white font-semibold py-2 px-4 rounded transition duration-300`}
        onClick={() =>
          formulario.estado &&
          router.push(
            `/paginas/visual/encuestas/formulario/?id=${formulario.id}`
          )
        }
        disabled={!formulario.estado}
      >
        Responder
      </button>
    </div>
  );
}
