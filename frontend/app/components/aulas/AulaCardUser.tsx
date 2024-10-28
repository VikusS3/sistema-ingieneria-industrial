// AulaCard.tsx

import { AulaCardUserProps } from "@/app/types";
import { Pencil, Trash2 } from "lucide-react";

const AulaCardUser: React.FC<AulaCardUserProps> = ({ aula }) => {
  return (
    <li
      key={aula.id_aula}
      className="bg-white shadow-xl rounded-lg p-6 mb-4 transition-all duration-300 hover:shadow-2xl"
    >
      <article className="flex flex-col justify-center items-center">
        <h3 className="text-lg font-bold text-gray-800 mb-2">{aula.nombre}</h3>
        <p className="text-gray-600">
          <strong>Capacidad:</strong> {aula.capacidad}
        </p>
      </article>
    </li>
  );
};

export default AulaCardUser;
