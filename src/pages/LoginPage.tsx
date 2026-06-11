import React from "react";
import { Lock, Mail, RefreshCw } from "lucide-react";
import { Logo } from "../components/ui";

const CAPTCHA_CHARS =
  "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789";

function generateCaptcha(length = 6) {
  return Array.from({ length }, () =>
    CAPTCHA_CHARS[Math.floor(Math.random() * CAPTCHA_CHARS.length)]
  ).join("");
}

export function LoginPage({
  onBack,
  onLogin,
}: {
  onBack: () => void;
  onLogin: (email: string, password: string) => Promise<void>;
}) {
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [captcha, setCaptcha] = React.useState(() => generateCaptcha());
  const [captchaInput, setCaptchaInput] = React.useState("");
  const [error, setError] = React.useState("");
  const [loading, setLoading] = React.useState(false);

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setError("");

    if (captchaInput.trim() !== captcha) {
      setError("Invalid captcha.");
      setCaptcha(generateCaptcha());
      setCaptchaInput("");
      return;
    }

    setLoading(true);
    try {
      await onLogin(email, password);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Login failed.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="login-page">
      <form className="login-card" onSubmit={submit}>
        <div className="login-aside">
          <Logo />
          <div className="candidate-copy">
            <strong>Dear Candidate,</strong>
            <p>Welcome to CIT CAREERS</p>
            <strong>New Users:</strong>
            <p>Login with your personal email id for new registration</p>
            <strong>Existing Users:</strong>
            <p>Login with username(Email ID)</p>
          </div>
        </div>
        <div className="login-form">
          <div className="login-title">Login</div>
          <label>
            Email ID
            <span className="icon-input">
              <Mail size={14} />
              <input
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter Email ID"
              />
            </span>
          </label>
          <label>
            Password
            <span className="icon-input">
              <Lock size={14} />
              <input
                required
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter Password"
              />
            </span>
          </label>
          <label>
            Captcha<span className="required">*</span>
            <span className="icon-input">
              <Lock size={14} />
              <input
                required
                value={captchaInput}
                onChange={(e) => setCaptchaInput(e.target.value)}
                placeholder="Enter below captcha"
              />
            </span>
          </label>
          <div className="captcha-row">
            <strong>{captcha}</strong>
            <button
              type="button"
              onClick={() => setCaptcha(generateCaptcha())}
              aria-label="Refresh captcha"
            >
              <RefreshCw size={14} />
            </button>
          </div>
          {error && <p className="error">{error}</p>}
          <button className="primary login-submit" type="submit">
            <Lock size={13} />
            {loading ? "Logging in..." : "Login"}
          </button>
          <button className="link-muted" onClick={onBack} type="button">
            Back
          </button>
        </div>
      </form>
    </main>
  );
}
