import AuthGuard from "@/app/components/AuthGuard";

export default function Page() {
  return (
    <AuthGuard>
      <div>
        <h1>Dashboard Usuario</h1>
      </div>
    </AuthGuard>
  );
}
