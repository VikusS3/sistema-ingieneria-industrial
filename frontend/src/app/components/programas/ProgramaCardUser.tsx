import { ProgramaCardUserProps } from "@/src/app/types/Programa";

const ProgramaCardUser: React.FC<ProgramaCardUserProps> = ({ programa }) => {
  return (
    <li
      key={programa.id_programa}
      className="p-4 bg-white shadow-lg rounded-lg mb-4 "
    >
      <article className="flex flex-col justify-center items-center text-center">
        <span className="text-sm text-blue-800 uppercase font-semibold">
          <strong>{programa.codigo}</strong>
        </span>
        <h3 className="text-xl font-bold mt-2">{programa.nombre}</h3>
        <p className="text-gray-700 mt-1">{programa.descripcion}</p>
      </article>
    </li>
  );
};

export default ProgramaCardUser;
