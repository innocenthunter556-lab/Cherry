import type { Metadata } from "next";
import { AdminLoginForm } from "@/components/admin-login-form";

export const metadata: Metadata = {
  title: "Admin Login",
  robots: { index: false, follow: false },
};

export default function AdminLoginPage() {
  return (
    <section className="flex min-h-[80vh] items-center justify-center bg-forest-deep px-4 pt-20">
      <AdminLoginForm />
    </section>
  );
}
