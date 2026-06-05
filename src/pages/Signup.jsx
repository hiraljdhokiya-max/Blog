import { useState } from "react";

import { supabase } from "../Services/Supabase";

export default function Signup() {
  const [email, setEmail] = useState("");

  const [password, setPassword] = useState("");

  async function handleSignup(e) {
    e.preventDefault();

    const { error } = await supabase.auth.signUp({
      email,
      password,
    });

    if (error) {
      alert(error.message);
    } else {
      alert("Account Created");
    }
  }

  return (
    <div>
      <h1>Register</h1>

      <form onSubmit={handleSignup}>
        <input
          type="email"
          placeholder="Enter Email"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Enter Password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button type="submit">Register</button>
      </form>
    </div>
  );
}
