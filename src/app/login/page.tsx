import AuthForm from "@/components/AuthForm";

export default function LoginPage() {
  return (
    <main className="mx-auto max-w-5xl p-6">
      <div className="mb-6">
        <h2 className="text-3xl font-bold">Welcome back</h2>
        <p className="text-sm text-gray-600">Sign in to your account</p>
      </div>
      <AuthForm />
    </main>
  );
}