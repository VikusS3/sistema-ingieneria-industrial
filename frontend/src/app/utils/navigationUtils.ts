import { useRouter } from "next/navigation";

export const useNavigateTo = () => {
  const router = useRouter();

  const navigateTo = (path: string) => {
    router.push(path);
  };

  const redirectToDashboard = (rol: string) => {
    switch (rol) {
      case "admin":
        router.push("/paginas/dashboard");
        break;
      case "usuario":
        router.push("/paginas/dashboard/usuario");
        break;
      case "docente":
        router.push("/paginas/dashboard/docente");
        break;
      case "sustentaciones":
        router.push("/paginas/dashboard/sustentaciones");
        break;
      case "mesa_ayuda":
        router.push("/paginas/dashboard/mesa_ayuda");
        break;
      case "eventos":
        router.push("/paginas/dashboard/eventos");
        break;
      case "encuestas":
        router.push("/paginas/dashboard/encuestas");
        break;
      default:
        console.error("Rol no reconocido:", rol);
    }
  };
  return { navigateTo, redirectToDashboard };
};
