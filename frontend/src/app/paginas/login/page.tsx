import Login from "@/src/app/components/login";

export default function Page() {
  return (
    <div
      className="w-full h-screen flex items-center justify-center"
      style={{
        backgroundImage: "url('/ingieneria-industrial.webp')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <Login />
    </div>
  );
}
