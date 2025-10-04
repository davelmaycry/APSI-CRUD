import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import { supabase } from "../api/supabaseClient";
import type { User } from "../types";

interface Props {
  onLogin: (user: User) => void;
}

export default function Login({ onLogin }: Props) {
  const [form, setForm] = useState({ email: "", password: "" });
  const [message, setMessage] = useState("");
  const [error, setError] = useState(false);
  const [mode, setMode] = useState<"login" | "register">("login");

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!form.email || !form.password) {
      setError(true);
      setMessage("Form must be complete!");
      return;
    }

    try {
      // Simulate login without Supabase for now
      setError(false);
      const username = form.email.split("@")[0];
      setMessage(`"${username}" logged in successfully!`);
      const loggedInUser: User = {
        username,
        email: form.email,
        id: undefined,
      };
      onLogin(loggedInUser);
    } catch (err) {
      setError(true);
      setMessage(err instanceof Error ? err.message : "Login failed");
    }
  };

  return (
    <div className="container">
      <h2>{mode === "login" ? "Welcome Back" : "Create Account"}</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <input 
            name="email" 
            type="email" 
            placeholder="Email address" 
            onChange={handleChange} 
            required 
          />
        </div>
        <div className="form-group">
          <input 
            type="password" 
            name="password" 
            placeholder="Password" 
            onChange={handleChange} 
            required 
          />
        </div>
        <button type="submit" className="btn-primary">
          {mode === "login" ? "Sign In" : "Create Account"}
        </button>
      </form>
      <button 
        onClick={() => setMode(mode === "login" ? "register" : "login")}
        className="btn-secondary"
      >
        {mode === "login" ? "Need an account? Sign up" : "Have an account? Sign in"}
      </button>
      {message && (
        <div className={`message ${error ? "error" : "success"}`}>
          {message}
        </div>
      )}
    </div>
  );
}
