
import { useState, type FormEvent } from "react";
import "./App.css";

function App() {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!email.trim() || !password.trim()) {
      alert("Please enter your email and password.");
      return;
    }

    alert("Login form submitted successfully!");
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-left">
          <div className="brand">
            <div className="brand-icon">✦</div>
            <span>NovaSpace</span>
          </div>

          <div className="welcome-text">
            <span className="welcome-label">WELCOME BACK</span>
            <h1>Sign in to your account</h1>
            <p>
              Welcome back! Please enter your details
              to access your account.
            </p>
          </div>

          <form onSubmit={handleLogin}>
            <div className="input-group">
              <label htmlFor="email">Email address</label>
              <input
                id="email"
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
                required
              />
            </div>

            <div className="input-group">
              <div className="password-label">
                <label htmlFor="password">Password</label>
                <a href="#forgot">Forgot password?</a>
              </div>

              <div className="password-wrapper">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="current-password"
                  required
                />

                <button
                  type="button"
                  className="show-password"
                  onClick={() => setShowPassword((visible) => !visible)}
                  aria-pressed={showPassword}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            <div className="remember-row">
              <label>
                <input type="checkbox" />
                <span>Remember me</span>
              </label>
            </div>

            <button type="submit" className="login-button">
              Sign in
              <span>→</span>
            </button>
          </form>

          <div className="divider">
            <span>OR CONTINUE WITH</span>
          </div>

          <button
            type="button"
            className="google-button"
            onClick={() => alert("Google login is not connected yet.")}
          >
            <span className="google-icon">G</span>
            Continue with Google
          </button>

          <p className="signup-text">
            Don't have an account? <a href="#signup">Sign up</a>
          </p>
        </div>

        <div className="login-right">
          <div className="overlay"></div>

          <div className="right-content">
            <div className="quote-icon">“</div>
            <h2>Your journey<br />starts here.</h2>
            <p>
              Discover new possibilities, achieve your goals,
              and make every moment count.
            </p>

            <div className="testimonial">
              <div className="avatar">N</div>
              <div>
                <strong>NovaSpace Community</strong>
                <span>Building better experiences together.</span>
              </div>
            </div>
          </div>

          <div className="right-footer">
            © 2026 NovaSpace. All rights reserved.
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
