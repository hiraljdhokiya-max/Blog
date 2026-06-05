import { useState } from "react";
import { supabase } from "../Services/Supabase";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  async function handleLogin(e) {
    e.preventDefault();

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      alert(error.message);
    } else {
      alert("Login Successful");

      navigate("/home");
    }
  }

  async function handelGoogleLogin() {
    await supabase.auth.signInWithOAuth({
      provider: "google",

      options: {
        redirectTo: "http://localhost:3000/home",
      },
    });
  }

  return (
    <div className="login-page">
      <form onSubmit={handleLogin}>
        <h1>Login</h1>

        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button type="submit">Login</button>

        <button type="button" onClick={handelGoogleLogin}>
          Login with Google
        </button>
      </form>
    </div>
  );
}
