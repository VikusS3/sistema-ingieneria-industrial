// hooks/useAuth.tsx
"use client";
import { useState, useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import api from "@/src/app/lib/axiosConfig";
import { handleError } from "@/src/app/utils/errorHandler"; // Si tienes un manejador de errores
import { toast } from "sonner";
import { Usuario } from "@/src/app/types";
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";

const useAuth = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  const [usuarioData, setUsuarioData] = useState<Usuario | null>(null);
  const router = useRouter();
  const pathname = usePathname();
  const MySwal = withReactContent(Swal);

  useEffect(() => {
    const storedUsuario = localStorage.getItem("usuario");
    const storedToken = localStorage.getItem("token");

    if (storedUsuario && storedToken) {
      setIsAuthenticated(true);
      setUsuarioData(JSON.parse(storedUsuario));
    }

    // Si ya está autenticado y en la página de login, redirigir a dashboard segun el rol
    if (pathname === "/" && storedUsuario) {
      router.replace("/paginas/dashboard");
    }

    setLoading(false);
  }, [router, pathname]); // Asegurarse de que se actualice cuando cambie pathname

  const login = async (dni: string) => {
    try {
      const response = await api.post("/login", { dni }); // Cambia esto según tu API
      const { token, refresh_token, usuario } = response.data;

      localStorage.setItem("token", token); // Guardar token en localStorage
      localStorage.setItem("refresh_token", refresh_token); // Guardar refresh token en localStorage
      localStorage.setItem("usuario", JSON.stringify(usuario)); // Guardar usuario si es necesario

      setIsAuthenticated(true);
      const usuarioData = response.data.usuario;
      setUsuarioData(usuarioData);

      // Mostrar mensaje de éxito con SweetAlert
      MySwal.fire({
        title: "¡Bienvenido!",
        text: "Has iniciado sesión correctamente.",
        icon: "success",
        confirmButtonText: "Aceptar",
      });

      // Redirigir a su página correspondiente según su rol
      if (usuarioData.rol === "admin") router.push("/paginas/dashboard");
      else if (usuarioData.rol === "usuario")
        router.push("/paginas/dashboard/usuario");
      else if (usuarioData.rol === "docente")
        router.push("/paginas/dashboard/docente");
      else if (usuarioData.rol === "sustentaciones")
        router.push("/paginas/dashboard/sustentaciones");
      else if (usuarioData.rol === "mesa_ayuda")
        router.push("/paginas/dashboard/mesa_ayuda");
      else if (usuarioData.rol === "eventos")
        router.push("/paginas/dashboard/eventos");
      else if (usuarioData.rol === "encuestas")
        router.push("/paginas/dashboard/encuestas");
    } catch (error) {
      handleError(error); // Maneja el error según tu lógica
      toast.error("Error al iniciar sesión"); // Muestra un mensaje de error
    }
  };

  const logout = () => {
    MySwal.fire({
      title: "¿Estás seguro?",
      text: "¿Quieres cerrar sesión?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Sí, cerrar sesión",
      cancelButtonText: "Cancelar",
    }).then((result) => {
      if (result.isConfirmed) {
        localStorage.removeItem("token");
        localStorage.removeItem("refresh_token");
        localStorage.removeItem("usuario");
        setIsAuthenticated(false);
        router.push("/");
      }
    });
  };

  return { isAuthenticated, loading, login, logout, usuarioData };
};

export default useAuth;
