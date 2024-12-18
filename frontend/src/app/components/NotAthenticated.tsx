import { LogIn, ShieldX } from "lucide-react";

export default function NotAuthenticated() {
  const handleLoginRedirect = () => {
    window.location.href = "/";
  };
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl p-8 max-w-md w-full mx-auto text-center space-y-6 border border-gray-100">
        <div className="flex justify-center">
          <div className="bg-red-50 p-3 rounded-full">
            <ShieldX className="w-12 h-12 text-red-500" />
          </div>
        </div>

        <div className="space-y-2">
          <h1 className="text-2xl font-bold text-gray-900">
            Acceso Restringido
          </h1>
          <p className="text-gray-600">
            Por favor inicie sesión para acceder a esta página.
          </p>
        </div>

        <button
          onClick={handleLoginRedirect}
          className="w-full bg-indigo-600 text-white py-3 px-6 rounded-lg font-medium 
                   hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 
                   focus:ring-offset-2 transition-colors duration-200 flex items-center justify-center gap-2"
        >
          <LogIn className="w-5 h-5" />
          Regresar al Login
        </button>
      </div>
    </div>
  );
}
