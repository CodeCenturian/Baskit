import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function AccountForm({ title, fields, loading, onSubmit, action, prompt, alternate, alternatePath }) {
  function submitAccountForm(event) {
    event.preventDefault();
    const fieldsByName = Object.fromEntries(new FormData(event.currentTarget));
    onSubmit(fieldsByName);
  }

  return (
    <div className="shell account-layout">
      <div className="account-photo">
        <img src="/baskit-editorial.jpg" alt="" />
      </div>
      <div className="account-content">
        <h1 className="page-title">{title}</h1>
        <form className="account-form" onSubmit={submitAccountForm}>
          {fields.map(({ name, label, type = "text", autoComplete }) => (
            <label key={name}>
              {label}
              <input name={name} type={type} autoComplete={autoComplete} required />
            </label>
          ))}
          <button className="button button-primary" type="submit" disabled={loading}>
            {loading ? "Please wait…" : action} <ArrowRight size={17} />
          </button>
        </form>
        <p className="account-prompt">{prompt} <Link to={alternatePath}>{alternate}</Link></p>
      </div>
    </div>
  );
}
