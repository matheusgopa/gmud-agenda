import { useState } from "react";

export default function Login({ onLogin }: { onLogin: (user: string) => void }) {
  const [usuario, setUsuario] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState("");

  const usuariosMock = [
    { usuario: "medico1", senha: "12345", nome: "Dr. João Silva" },
    { usuario: "medico2", senha: "abcde", nome: "Dra. Maria Souza" },
  ];

  const handleLogin = () => {
    const usuarioValido = usuariosMock.find(
      (u) => u.usuario === usuario && u.senha === senha
    );

    if (usuarioValido) {
      localStorage.setItem("user", usuarioValido.nome);
      onLogin(usuarioValido.nome);
    } else {
      setErro("Usuário ou senha incorretos.");
    }
  };

  const handleBiometria = async () => {
    try {
      alert("Simulação de login biométrico 🧬 (WebAuthn futuramente)");
    } catch (error) {
      console.error(error);
      setErro("Falha na autenticação biométrica.");
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F4F6FA]">
      <div className="bg-white shadow-lg rounded-2xl p-8 w-[400px] text-center border border-gray-100">
        <h1 className="text-2xl font-bold text-[#2C3E91] mb-2">
          Hospital HSM
        </h1>
        <p className="text-gray-500 mb-6">Acesso Médico</p>

        <input
          type="text"
          placeholder="Usuário"
          value={usuario}
          onChange={(e) => setUsuario(e.target.value)}
          className="w-full mb-3 p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#32B8C0]"
        />

        <input
          type="password"
          placeholder="Senha"
          value={senha}
          onChange={(e) => setSenha(e.target.value)}
          className="w-full mb-3 p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#32B8C0]"
        />

        {erro && <p className="text-red-600 text-sm mb-3">{erro}</p>}

        <button
          onClick={handleLogin}
          className="w-full bg-[#2C3E91] hover:bg-[#243676] text-white py-2 rounded-lg font-semibold transition"
        >
          Entrar
        </button>

        <button
          onClick={handleBiometria}
          className="w-full bg-[#32B8C0] hover:bg-[#2AA3AB] text-white py-2 rounded-lg font-semibold mt-3 transition"
        >
          Entrar com Biometria
        </button>
      </div>
    </div>
  );
}
