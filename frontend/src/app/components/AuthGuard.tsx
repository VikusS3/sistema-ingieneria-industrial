// components/AuthGuard.tsx
"use client";

import { ReactNode } from "react";
import useAuth from "@/src/app/hooks/Auth/useAuth";
import NotAuthenticated from "./NotAthenticated";
import { Loading } from "./Loading";

interface AuthGuardProps {
  children: ReactNode;
}

const AuthGuard = ({ children }: AuthGuardProps) => {
  const { isAuthenticated, loading } = useAuth();

  // Muestra un loading si aún se está verificando la autenticación
  if (loading) {
    return <Loading size="lg" message="Verificando autenticación..." />;
  }

  // Muestra el componente de restricción si no está autenticado
  if (!isAuthenticated) {
    return <NotAuthenticated />;
  }

  // Renderiza los componentes protegidos si está autenticado
  return <>{children}</>;
};

export default AuthGuard;
