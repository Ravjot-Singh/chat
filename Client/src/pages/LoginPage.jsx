import { useState } from "react"
import { useAuthStore } from "../store/useAuthStore.js";
import { MailIcon, LoaderIcon, LockIcon } from "lucide-react";
import { Link } from "react-router";
import AuthLayout, { AuthField, authButtonClass, authLinkClass } from "../components/AuthLayout";

function LoginPage() {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const { login, isLoggingIn } = useAuthStore();

  const handleSubmit = (e) => {
    e.preventDefault();
    login(formData);
  };

  return (
    <AuthLayout
      subtitle="Log in to your account"
      footer={
        <>
          New here?{" "}
          <Link to="/signup" className={authLinkClass}>
            Create an account
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-4">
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
          autoComplete="current-password"
          value={formData.password}
          onChange={(e) => setFormData({ ...formData, password: e.target.value })}
          placeholder="Enter your password"
        />

        <button className={`${authButtonClass} mt-2`} type="submit" disabled={isLoggingIn}>
          {isLoggingIn ? <LoaderIcon className="size-5 animate-spin" /> : "Log in"}
        </button>
      </form>
    </AuthLayout>
  );
}
export default LoginPage;
