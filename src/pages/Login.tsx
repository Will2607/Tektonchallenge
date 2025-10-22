import { FormEvent, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "../store/auth";

export default function Login() {
  const navigate = useNavigate();
  const login = useAuthStore((s) => s.login);

  const [email, setEmail] = useState("demo@tenpo.com");
  const [password, setPassword] = useState("12345678");
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErr(null);
    setLoading(true);
    try {
      if (!email || !password) throw new Error("Completa email y password");
      await login(email, password);
      navigate("/", { replace: true });
    } catch (error: any) {
      setErr(error?.message ?? "Error de login");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div className="card login-card">
        <h2>LOGIN</h2>
        <p className="helper">Login falso (200 OK + token-fake)</p>
        <form onSubmit={onSubmit}>
          <div className="form-row">
            <label>Email</label>
            <input
              className="input"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="tú@correo.com"
            />
          </div>
          <div className="form-row">
            <label>Password</label>
            <input
              className="input"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
            />
          </div>
          {err && <div className="helper" style={{ color: "tomato" }}>{err}</div>}
          <div style={{ display: "flex", gap: 8, marginTop: 10 }}>
            <button className="primary" type="submit" disabled={loading}>
              {loading ? "Ingresando..." : "Ingresar"}
            </button>
            <button
              className="secondary"
              type="button"
              onClick={() => { setEmail("demo@tenpo.com"); setPassword("12345678"); }}
            >
              Autocompletar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
