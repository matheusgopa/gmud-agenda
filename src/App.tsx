import { useState } from "react";
import Login from "./Login";
import GmudAgendaForm from "./GmudAgendaForm";

export default function App() {
  const [user, setUser] = useState(localStorage.getItem("user") || "");

  if (!user) {
    return <Login onLogin={setUser} />;
  }

  return (
    <div>
      <header className="bg-[#2C3E91] text-white py-3 px-4 flex justify-between items-center shadow-md">
  <span>Bem-vindo, {user} | Hospital HSM</span>
  <button
    onClick={() => {
      localStorage.removeItem("user");
      window.location.reload();
    }}
    className="bg-[#32B8C0] hover:bg-[#2AA3AB] text-white px-4 py-1 rounded-md text-sm font-semibold transition"
  >
    Sair
  </button>
</header>
      <GmudAgendaForm />
    </div>
  );
}
