// SemestreCard.tsx
import { SemestreCardUserProps } from "@/src/app/types/Semestre";

const SemestreCardUser: React.FC<SemestreCardUserProps> = ({ semestre }) => {
  return (
    <li
      key={semestre.id_semestre}
      className={`${
        semestre.estado === "inactivo" ? "bg-gray-200" : "bg-white"
      } 
      rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300`}
    >
      <article className="flex flex-col justify-between h-full p-6">
        <div>
          <h3 className="text-xl font-semibold text-gray-900 mb-1">
            {semestre.nombre}
          </h3>
          <p className="text-gray-700">
            <strong>Fecha de Inicio:</strong> {semestre.fecha_inicio}
          </p>
          <p className="text-gray-700">
            <strong>Fecha de Fin:</strong>{" "}
            {semestre.fecha_fin ? semestre.fecha_fin : "No definida"}
          </p>
        </div>
      </article>
    </li>
  );
};

export default SemestreCardUser;
