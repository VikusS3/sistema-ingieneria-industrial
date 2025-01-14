import React from "react";

const Page = () => {
  return (
    <div className="min-h-screen bg-gray-300 flex items-center justify-center py-12 px-6">
      <div className="w-full max-w-2xl p-8 bg-white shadow-lg rounded-lg">
        <h1 className="text-3xl font-semibold text-gray-800 mb-6 text-center">
          ¡Gracias por responder!
        </h1>
        <p className="text-lg text-gray-600 text-center mb-6">
          Tu respuesta ha sido enviada con éxito. ¡Te agradecemos tu tiempo!
        </p>
        <div className="text-center">
          <a
            href="/"
            className="inline-block px-6 py-3 bg-indigo-600 text-white font-medium text-lg rounded-lg hover:bg-indigo-700"
          >
            Volver al inicio
          </a>
        </div>
      </div>
    </div>
  );
};

export default Page;
