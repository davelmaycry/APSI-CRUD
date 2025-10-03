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
      if (mode === "register") {
        const { data, error } = await supabase.auth.signUp({
          email: form.email,
          password: form.password,
        });

        if (error || !data) {
          setError(true);
          setMessage(error?.message || "Registration failed");
          return;
        }

        if (data.user && data.session) {
          setError(false);
          const username = data.user.email ? data.user.email.split("@")[0] : "";
          setMessage(`"${username}" registered & logged in!`);
          const loggedInUser: User = {
            username,
            email: data.user.email || "",
            id: undefined,
          };
          onLogin(loggedInUser);
          return;
        }

        setError(false);
        setMessage("Registration successful. Check your email to confirm.");
        return;
      }

      const { data, error } = await supabase.auth.signInWithPassword({
        email: form.email,
        password: form.password,
      });

      if (error || !data || !data.user) {
        setError(true);
        setMessage(error?.message || "Login failed");
      } else {
        setError(false);
        const username = data.user.email ? data.user.email.split("@")[0] : "";
        setMessage(`"${username}" logged in successfully!`);
        const loggedInUser: User = {
          username,
          email: data.user.email || "",
          id: undefined,
        };
        onLogin(loggedInUser);
      }
    } catch (err) {
      setError(true);
      setMessage(err instanceof Error ? err.message : "Login failed");
    }
  };

  return (
    <div>
      <h2>{mode === "login" ? "Login" : "Register"}</h2>
      <form onSubmit={handleSubmit}>
        <input name="email" type="email" placeholder="Email" onChange={handleChange} required />
        <input type="password" name="password" placeholder="Password" onChange={handleChange} required />
        <button type="submit">{mode === "login" ? "Login" : "Register"}</button>
      </form>
      <button onClick={() => setMode(mode === "login" ? "register" : "login")}>
        {mode === "login" ? "Need an account? Register" : "Have an account? Login"}
      </button>
      {message && <p className={error ? "text-red-700" : "text-green-700"}>{message}</p>}
    </div>
  );
}
