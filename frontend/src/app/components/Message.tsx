export const Message = ({ mensaje }: { mensaje: string }) => {
  return (
    <div className="absolute top-0 left-0 right-0 bg-indigo-600 text-white text-sm p-4 text-center shadow-xl rounded-md mx-4 my-6 transform transition-all duration-300 ease-in-out w-96">
      <div className="flex items-center justify-center space-x-2">
        <svg
          className="w-5 h-5 text-white"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M12 8c2.21 0 4 1.79 4 4s-1.79 4-4 4-4-1.79-4-4 1.79-4 4-4zm0 0V4m0 4l4 4m-4-4L8 8"
          />
        </svg>
        <p className="flex-1">{mensaje}</p>
      </div>
    </div>
  );
};
