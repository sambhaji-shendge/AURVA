
import { useState } from "react";

function Login() {
  const [isRegister, setIsRegister] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setMessage("");
    setLoading(true);

    try {
      const endpoint = isRegister
        ? "https://aurva-backend.onrender.com/api/register"
        : "https://aurva-backend.onrender.com/api/login";

      const body = isRegister
        ? { name, email, password }
        : { email, password };

      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(body)
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Something went wrong.");
      }

      if (isRegister) {
        alert("Account created successfully! Please login.");
        setIsRegister(false);
        setPassword("");
      } else {
        alert("Login successful! Welcome to AURVA.");
        window.location.href = "/";
      }

    } catch (error) {
      setMessage(error.message || "Server connection failed.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="login-page">
      <div className="login-box">
        <p className="small-heading">WELCOME TO AURVA</p>

        <h2>{isRegister ? "Create Account" : "Welcome Back"}</h2>

        <p>
          {isRegister
            ? "Register to explore our beautiful collections."
            : "Login to continue your journey with AURVA."}
        </p>

        <form onSubmit={handleSubmit}>
          {isRegister && (
            <input
              type="text"
              placeholder="Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          )}

          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            minLength={6}
            required
          />

          <button
            type="submit"
            className="gold-button"
            disabled={loading}
          >
            {loading
              ? "PLEASE WAIT..."
              : isRegister
                ? "REGISTER →"
                : "LOGIN →"}
          </button>
        </form>

        {message && (
          <p style={{ color: "red", marginTop: "15px" }}>
            {message}
          </p>
        )}

        <p className="switch-login">
          {isRegister ? "Already have an account?" : "New to AURVA?"}

          <button
            type="button"
            onClick={() => {
              setIsRegister(!isRegister);
              setMessage("");
            }}
          >
            {isRegister ? " Login" : " Create Account"}
          </button>
        </p>
      </div>
    </section>
  );
}

export default Login;
