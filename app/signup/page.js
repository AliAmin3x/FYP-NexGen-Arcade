import AuthLayout from "@/components/auth/AuthLayout";
import SignupForm from "@/components/auth/SignupForm";

export const metadata = { title: "Create account" };

export default function SignupPage() {
  return (
    <AuthLayout title="Join NexGen" subtitle="One account for your library, wishlist and orders." image="/img2.jpg">
      <SignupForm />
    </AuthLayout>
  );
}
