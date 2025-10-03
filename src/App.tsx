import { useState } from "react";
import Login from "./components/Login";
import Items from "./pages/Items";
import type { User } from "./types";

export default function App() {
  const [user, setUser] = useState<User | null>(null);

  const handleLogout = () => setUser(null);

  return <div>{user ? <Items onLogout={handleLogout} /> : <Login onLogin={setUser} />}</div>;
}
