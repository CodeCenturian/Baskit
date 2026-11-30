import AccountForm from "../components/AccountForm";
import { useUserStore } from "../stores/useUserStore";

const fields = [
  { name: "name", label: "Full name", autoComplete: "name" },
  { name: "email", label: "Email address", type: "email", autoComplete: "email" },
  { name: "password", label: "Password", type: "password", autoComplete: "new-password" },
  { name: "confirmPassword", label: "Confirm password", type: "password", autoComplete: "new-password" },
];

export default function SignUpPage() {
  const { signup, loading } = useUserStore();
  return (
    <AccountForm
      title="Create an account."
      fields={fields}
      loading={loading}
      onSubmit={signup}
      action="Create account"
      prompt="Already have an account?"
      alternate="Sign in"
      alternatePath="/login"
    />
  );
}
