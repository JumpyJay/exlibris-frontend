import RegisterForm from "@/app/(auth)/register/components/RegisterForm";
import Link from "next/link";

export default function RegisterPage() {
  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-md space-y-8">
        <div className="text-center space-y-2">
          <h1 className="text-4xl font-medium tracking-tight text-balance">
            Create your account
          </h1>
          <p className="text-muted-foreground text-balance">
            Get started with your free account today
          </p>
        </div>

        <RegisterForm />

        <p className="text-center text-sm text-muted-foreground">
          {"Already have an account? "}
          <Link
            href="/login"
            className="font-medium text-foreground hover:underline underline-offset-4"
          >
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
