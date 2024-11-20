"use client";

import { useEffect, useState } from "react";
import useAuth from "../hooks/Auth/useAuth";
import Image from "next/image";
import { useRouter } from "next/navigation";

export default function Login() {
  const [dni, setDni] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { login, isAuthenticated } = useAuth();

  const router = useRouter();

  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    await login(dni);
    setIsLoading(false);
  };

  useEffect(() => {
    if (isAuthenticated) {
      router.push("/pages/dashboard");
    }
  }, [isAuthenticated]);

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
          <div className="mb-4">
            <label
              htmlFor="dni"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              DNI
            </label>
            <input
              type="text"
              id="dni"
              value={dni}
              onChange={(e) => setDni(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Ingrese su DNI"
              required
            />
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
