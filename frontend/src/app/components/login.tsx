"use client";
import { useState } from "react";
import useAuth from "../hooks/Auth/useAuth";
import Image from "next/image";
import { Eye, EyeOff } from "lucide-react";

export default function Login() {
  const [dni, setDni] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuth();
  //estado para mostrar y ocultar contraseña
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    await login(dni);
    setIsLoading(false);
  };

  //funcion para mostrar y ocultar contraseña
  const handleShowPassword = () => {
    setShowPassword(!showPassword);
  };

  return (
    <div className="flex justify-center items-center flex-col gap-5 w-full">
      <div
        className="bg-white p-2 rounded-full w-56 h-56 mx-auto flex
         justify-center items-center shadow-xl"
      >
        <Image
          src="/logoPost.webp"
          alt="Logo"
          width={300}
          height={300}
          className="mx-auto rounded-lg "
        />
      </div>
      <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md">
        <h1 className="text-2xl font-bold text-center text-gray-800 mt-4">
          Iniciar sesión
        </h1>
        <form onSubmit={handleLogin}>
          <div className="mb-4 relative">
            <label
              htmlFor="dni"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              Contraseña
            </label>
            <input
              type={showPassword ? "text" : "password"}
              id="dni"
              name="dni"
              value={dni}
              onChange={(e) => setDni(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="Contraseña"
              required
              autoComplete="off"
            />
            <button
              type="button"
              className="absolute right-3 top-9 text-gray-500"
              onClick={handleShowPassword}
            >
              {showPassword ? <EyeOff /> : <Eye />}
            </button>
          </div>
          <button
            type="submit"
            className="w-full bg-blue-500 text-white py-2 px-4 rounded-md hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50 flex items-center justify-center"
            disabled={isLoading}
          >
            {isLoading ? "Cargando..." : "Iniciar sesión"}
          </button>
          {/*link solo para ver el horario carpeta visual*/}
        </form>
      </div>
    </div>
  );
}
