import AccountForm from "../components/AccountForm";
import { useUserStore } from "../stores/useUserStore";

const fields = [
  { name: "email", label: "Email address", type: "email", autoComplete: "email" },
  { name: "password", label: "Password", type: "password", autoComplete: "current-password" },
];

export default function LoginPage() {
  const { login, loading } = useUserStore();
  return (
    <AccountForm
      title="Welcome back."
      fields={fields}
      loading={loading}
      onSubmit={({ email, password }) => login(email, password)}
      action="Sign in"
      prompt="New to Baskit?"
      alternate="Create an account"
      alternatePath="/signup"
    />
  );
}
