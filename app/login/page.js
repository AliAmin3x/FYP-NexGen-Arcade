import AuthLayout from "@/components/auth/AuthLayout";
import LoginForm from "@/components/auth/LoginForm";

export const metadata = { title: "Sign in" };

export default function LoginPage() {
  return (
    <AuthLayout title="Welcome back" subtitle="Sign in to your NexGen account.">
      <LoginForm demoMode={process.env.DEMO_MODE === "true"} />
    </AuthLayout>
  );
}
