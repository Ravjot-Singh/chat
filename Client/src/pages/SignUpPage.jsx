import { useState } from "react"
import { useAuthStore } from "../store/useAuthStore.js";
import { LockIcon, MailIcon, UserIcon, LoaderIcon } from "lucide-react";
import { Link } from "react-router";
import AuthLayout, { AuthField, authButtonClass, authLinkClass } from "../components/AuthLayout";

function SignUpPage() {
  const [formData, setFormData] = useState({ fullName: "", email: "", password: "" });
  const { signup, isSigningUp } = useAuthStore();

  const handleSubmit = (e) => {
    e.preventDefault();
    signup(formData);
  };

  return (
    <AuthLayout
      subtitle="Create your account"
      footer={
        <>
          Already have an account?{" "}
          <Link to="/login" className={authLinkClass}>
            Log in
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <AuthField
          label="Full name"
          icon={UserIcon}
          type="text"
          autoComplete="name"
          value={formData.fullName}
          onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
          placeholder="John Doe"
        />

        <AuthField
          label="Email"
          icon={MailIcon}
          type="email"
          autoComplete="email"
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          placeholder="you@example.com"
        />

        <AuthField
          label="Password"
          icon={LockIcon}
          type="password"
          autoComplete="new-password"
          value={formData.password}
          onChange={(e) => setFormData({ ...formData, password: e.target.value })}
          placeholder="Choose a password"
        />

        <button className={`${authButtonClass} mt-2`} type="submit" disabled={isSigningUp}>
          {isSigningUp ? <LoaderIcon className="size-5 animate-spin" /> : "Create account"}
        </button>
      </form>
    </AuthLayout>
  );
}
export default SignUpPage;
