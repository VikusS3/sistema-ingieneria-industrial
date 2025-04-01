"use client";
import { Calendar, LogIn, Clock, BadgeHelp, ClipboardType } from "lucide-react";
import Image from "next/image";
import { useNavigateTo } from "./utils/navigationUtils";
import CustomButton from "./components/Buttons/ButonPage";
import { useFormulariosVisual } from "./hooks/Formularios/useFormularioVisual";
import { Message } from "./components/ui/Message";

// Definir los enlaces en una constante
const links = [
  {
    path: "/paginas/login/",
    label: "Iniciar Sesión",
    icon: <LogIn />,
  },
  {
    path: "/paginas/visual/sustentaciones/",
    label: "Sustentaciones",
    icon: <Calendar />,
  },
  {
    path: "/paginas/visual/eventos/",
    label: "Eventos",
    icon: <Clock />,
  },
  {
    path: "/paginas/visual/",
    label: "Horario",
    icon: <Clock />,
  },
  {
    path: "/paginas/visual/mesaDeAyuda/",
    label: "Mesa de Ayuda",
    icon: <BadgeHelp />,
  },
  {
    path: "/paginas/visual/encuestas/",
    label: "Encuestas",
    icon: <ClipboardType />,
  },
];

export default function Home() {
  const { navigateTo } = useNavigateTo();
  const { notificationMessage } = useFormulariosVisual();
  const handleNavigation = (path: string) => {
    navigateTo(path);
  };

  return (
    <div
      className="min-h-screen bg-gradient-to-b from-blue-900 via-blue-800 to-blue-900 flex flex-col items-center justify-center p-4"
      style={{
        backgroundImage: "url('/ingieneria-industrial.webp')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Notification Message */}
      {notificationMessage && <Message mensaje={notificationMessage} />}
      {/* Main Content Container */}
      <div className="max-w-3xl w-full text-center space-y-8">
        {/* Logo and Text Section */}
        <div className="space-y-6">
          <div
            className="bg-white p-2 rounded-full w-56 h-56 mx-auto flex
         justify-center items-center shadow-xl"
          >
            <Image
              src="/logo.webp"
              alt="UNMSM Logo"
              width={192}
              height={192}
              quality={100}
              className="rounded-full"
            />
          </div>

          <div className="space-y-2">
            <h1 className="text-black text-4xl font-bold tracking-tight">
              Universidad Nacional Mayor de San Marcos
            </h1>
            <h2 className="text-zlate-800 text-xl font-medium">
              Facultad de Ingeniería Industrial - Unidad de Posgrado
            </h2>
          </div>
        </div>

        {/* Buttons Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-2xl mx-auto px-4">
          {links.map((link, index) => (
            <CustomButton
              key={index}
              onClick={() => handleNavigation(link.path)}
              icon={link.icon}
              label={link.label}
            />
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className="absolute bottom-0 text-black/85 text-sm">
        © {new Date().getFullYear()} Universidad Nacional Mayor de San Marcos
      </div>
    </div>
  );
}
