// hooks/useAuth.tsx
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import api from "@/app/lib/axiosConfig";
import { handleError } from "@/app/utils/errorHandler"; // Si tienes un manejador de errores
import { toast } from "sonner";
import { Usuario } from "@/app/types";

const useAuth = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);
  const [usuarioData, setUsuarioData] = useState<Usuario | null>(null);
  const router = useRouter();

  useEffect(() => {
    const storedUsuario = localStorage.getItem("usuario");
    if (storedUsuario) {
      setIsAuthenticated(true);
      setUsuarioData(JSON.parse(storedUsuario));
    }
    setLoading(false);
  }, []);

  const login = async (dni: string) => {
    try {
      const response = await api.post("/login", { dni }); // Cambia esto según tu API
      const token = response.data.token;
      localStorage.setItem("token", token);
      localStorage.setItem("usuario", JSON.stringify(response.data.usuario)); // Guardar usuario si es necesario
      setIsAuthenticated(true);
      const usuarioData = response.data.usuario;
      setUsuarioData(usuarioData);
      console.log(usuarioData.nombre);
      router.push("/pages/dashboard"); // Redirige al dashboard después de login exitoso
    } catch (error) {
      handleError(error); // Maneja el error según tu lógica
      toast.error("Error al iniciar sesión"); // Muestra un mensaje de error
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("usuario");
    setIsAuthenticated(false);
    router.push("/");
  };

  return { isAuthenticated, loading, login, logout, usuarioData };
};

export default useAuth;
