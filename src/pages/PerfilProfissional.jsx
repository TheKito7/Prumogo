import { useState } from "react";
import { ShieldCheck, UserPlus, CheckCircle, AlertCircle } from "lucide-react";

export default function PerfilProfissional({ membros, onCadastrarProfissional }) {
  const [form, setForm] = useState({
    nome: "",
    email: "",
    cpf: "",
    conselho: "CREA",
    numero_registro: "",
    uf_registro: "SE",
    titulo_profissional: "Engenheiro Civil",
    papel: "INSPETOR",
    situacao_registro: "VERIFICADO",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.nome || !form.numero_registro) return;
    const iniciais = form.nome
      .split(" ")
      .slice(0, 2)
      .map((n) => n[0])
      .join("")
      .toUpperCase();

    onCadastrarProfissional({
      id: membros.length + 10,
      iniciais,
      ...form,
      pode_assinar_laudos: form.situacao_registro === "VERIFICADO" && form.papel === "RESPONSAVEL_TECNICO",
    });

    setForm({
      nome: "",
      email: "",
      cpf: "",
      conselho: "CREA",
      numero_registro: "",
      uf_registro: "SE",
      titulo_profissional: "Engenheiro Civil",
      papel: "INSPETOR",
      situacao_registro: "VERIFICADO",
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-slate-900">Cadastro & Governança Profissional</h2>
        <p className="text-sm text-slate-500">
          Validação de registro no conselho de classe (CREA / CAU / CFT) e regra de bloqueio legal para assinatura de laudos.
        </p>
      </div>

      {/* Formulário de Cadastro de Profissional */}
      <form
        onSubmit={handleSubmit}
        className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-4"
      >
        <h3 className="font-bold text-slate-900 flex items-center gap-2">
          <UserPlus className="w-5 h-5 text-blue-600" />
          Novo Cadastro de Profissional Técnico
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Nome Completo *</label>
            <input
              type="text"
              required
              placeholder="Ex: Eng. Rafael Mendes"
              value={form.nome}
              onChange={(e) => setForm({ ...form, nome: e.target.value })}
              className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">E-mail Corporativo *</label>
            <input
              type="email"
              required
              placeholder="rafael@fourbyte.com.br"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">CPF</label>
            <input
              type="text"
              placeholder="000.000.000-00"
              value={form.cpf}
              onChange={(e) => setForm({ ...form, cpf: e.target.value })}
              className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Conselho</label>
            <select
              value={form.conselho}
              onChange={(e) => setForm({ ...form, conselho: e.target.value })}
              className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm"
            >
              <option value="CREA">CREA</option>
              <option value="CAU">CAU</option>
              <option value="CFT">CFT</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Número do Registro *</label>
            <input
              type="text"
              required
              placeholder="Ex: 271940-D"
              value={form.numero_registro}
              onChange={(e) => setForm({ ...form, numero_registro: e.target.value })}
              className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">UF Registro</label>
            <input
              type="text"
              maxLength={2}
              value={form.uf_registro}
              onChange={(e) => setForm({ ...form, uf_registro: e.target.value.toUpperCase() })}
              className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Papel no Espaço</label>
            <select
              value={form.papel}
              onChange={(e) => setForm({ ...form, papel: e.target.value })}
              className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm"
            >
              <option value="RESPONSAVEL_TECNICO">Responsável Técnico (Assina Laudos)</option>
              <option value="INSPETOR">Inspetor de Campo</option>
              <option value="REVISOR">Revisor</option>
            </select>
          </div>
        </div>

        <div className="flex items-center justify-between pt-2">
          <div className="flex items-center gap-2 text-xs text-slate-600">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>
              Regra do Banco: Apenas profissionais com registro <strong>VERIFICADO</strong> podem aprovar laudos.
            </span>
          </div>
          <button
            type="submit"
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm px-5 py-2.5 rounded-xl"
          >
            Cadastrar e Vincular Profissional
          </button>
        </div>
      </form>

      {/* Equipe Vinculada */}
      <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
        <table className="w-full text-left border-collapse text-sm">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200 text-xs uppercase text-slate-500">
              <th className="py-3 px-4">Profissional</th>
              <th className="py-3 px-4">Registro</th>
              <th className="py-3 px-4">Papel</th>
              <th className="py-3 px-4">Situação</th>
              <th className="py-3 px-4">Assinatura de Laudo</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {membros.map((m) => (
              <tr key={m.id}>
                <td className="py-3.5 px-4">
                  <strong className="text-slate-900 block">{m.nome}</strong>
                  <span className="text-xs text-slate-500">{m.email}</span>
                </td>
                <td className="py-3.5 px-4 font-mono text-xs font-semibold">
                  {m.conselho}-{m.uf_registro} {m.numero_registro}
                </td>
                <td className="py-3.5 px-4 text-xs font-semibold text-slate-700">{m.papel}</td>
                <td className="py-3.5 px-4">
                  <span className="inline-flex items-center gap-1 text-xs font-semibold bg-emerald-50 text-emerald-700 px-2.5 py-0.5 rounded-full">
                    <CheckCircle className="w-3.5 h-3.5" /> {m.situacao_registro}
                  </span>
                </td>
                <td className="py-3.5 px-4 text-xs">
                  {m.pode_assinar_laudos ? (
                    <span className="text-emerald-700 font-semibold">Habilitado (RT)</span>
                  ) : (
                    <span className="text-slate-400 inline-flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5" /> Bloqueado pela Trigger
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}