// @/app/components/UserCard.tsx

"use client";
import { UserCardProps } from "@/app/types";
import { CreditCard, Mail, UserCircle, Pencil, Trash2 } from "lucide-react";

const UserCard: React.FC<UserCardProps> = ({
  usuario,
  onUserChange,
  handleDelete,
}) => {
  return (
    <div
      className={`p-4 ${
        usuario.estado === "inactivo" ? "bg-gray-200" : "bg-white"
      }
      rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 w-full h-full`}
    >
      <div className="flex justify-between items-start mb-4 flex-wrap">
        {" "}
        <div className="flex items-center gap-3 flex-1">
          {" "}
          <div className="bg-indigo-100 p-2 rounded-full">
            <UserCircle className="w-6 h-6 text-indigo-600" />
          </div>
          <div className="overflow-hidden text-ellipsis whitespace-nowrap">
            <h3 className="text-lg font-semibold text-gray-900 line-clamp-1">
              {usuario.nombre.split(" ")[0]} {""}
              {usuario.apellido.split(" ").length > 1
                ? usuario.apellido.split(" ").slice(0, 1).join(" ") + "..."
                : usuario.apellido}
            </h3>
            <p className="text-sm text-gray-500">{usuario.rol}</p>
          </div>
        </div>
        <div className="flex gap-1.5 flex-shrink-0 mt-2">
          {" "}
          <button
            onClick={() => onUserChange(usuario.id_usuario)}
            className="p-2 text-gray-600 hover:text-indigo-600 hover:bg-indigo-50 rounded-full transition-colors duration-200"
            aria-label="Edit user"
          >
            <Pencil className="w-5 h-5" />
          </button>
          <button
            onClick={() => handleDelete(usuario.id_usuario)}
            className="p-2 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded-full transition-colors duration-200"
            aria-label="Delete user"
          >
            <Trash2 className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="space-y-3">
        <div className="flex items-center gap-2 text-gray-600">
          <Mail className="w-4 h-4" />
          <span className="text-sm">{usuario.correo}</span>
        </div>
        <div className="flex items-center gap-2 text-gray-600">
          <CreditCard className="w-4 h-4" />
          <span className="text-sm">
            Dni:
            <span className="text-gray-800 font-semibold">{usuario.dni}</span>
          </span>
        </div>
        <div className="flex items-center gap-2 text-gray-600">
          <UserCircle className="w-4 h-4" />
          <span className="text-sm">
            Rol:
            <span className="text-gray-800 font-semibold">{usuario.rol}</span>
          </span>
        </div>
        <div className="flex items-center gap-2 text-gray-600">
          <span className="text-sm">
            Estado:
            <span className="text-gray-800 font-semibold">
              {usuario.estado}
            </span>
          </span>
        </div>
      </div>
    </div>
  );
};

export default UserCard;
