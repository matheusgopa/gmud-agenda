import React, { useState } from "react";

export default function GmudAgendaForm() {
  const [form, setForm] = useState({
    medico: "",
    tipo: "Abertura de Agenda",
    data: "",
    observacao: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Dados enviados:", form);
    alert("Solicitação enviada com sucesso!");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <div className="bg-white shadow-xl rounded-2xl w-full max-w-lg p-8">
        <h1 className="text-2xl font-bold text-gray-800 mb-6 text-center">
          Solicitação de Abertura/Fechamento de Agenda
        </h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Médico Solicitante */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Médico Solicitante
            </label>
            <input
              type="text"
              name="medico"
              value={form.medico}
              onChange={handleChange}
              placeholder="Digite o nome do médico"
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          {/* Tipo de Solicitação */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Tipo de Solicitação
            </label>
            <select
              name="tipo"
              value={form.tipo}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
            >
              <option value="Abertura de Agenda">Abertura de Agenda</option>
              <option value="Fechamento de Agenda">Fechamento de Agenda</option>
            </select>
          </div>

          {/* Data da Agenda */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Data da Agenda
            </label>
            <input
              type="date"
              name="data"
              value={form.data}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          {/* Observação */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Observação (opcional)
            </label>
            <textarea
              name="observacao"
              value={form.observacao}
              onChange={handleChange}
              rows={3}
              placeholder="Ex: Justificativa, observações..."
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          {/* Botão de Enviar */}
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 transition"
          >
            Enviar Solicitação
          </button>
        </form>
      </div>
    </div>
  );
}
