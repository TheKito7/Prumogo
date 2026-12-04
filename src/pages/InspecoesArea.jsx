import { useState } from "react";
import { Plus, CheckCircle2, Clock, ClipboardList, AlertTriangle } from "lucide-react";

export default function InspecoesArea({
  ativos,
  inspecoes,
  checklistsModelo,
  onCriarInspecao,
  onAbrirAnomalias,
}) {
  const [mostrandoForm, setMostrandoForm] = useState(false);
  const [titulo, setTitulo] = useState("");
  const [ativoCodigo, setAtivoCodigo] = useState(ativos[0]?.codigo || "EST-001");
  const [disciplina, setDisciplina] = useState("Estrutural");
  const [respostasChecklist, setRespostasChecklist] = useState({});

  const modeloAtual =
    checklistsModelo.find((c) => c.disciplina.includes(disciplina)) || checklistsModelo[0];

  const handleSalvar = (e) => {
    e.preventDefault();
    if (!titulo.trim()) return;
    const ativoObj = ativos.find((a) => a.codigo === ativoCodigo);
    const naoConformes = Object.values(respostasChecklist).filter((v) => v === "NAO_CONFORME").length;

    onCriarInspecao({
      id: inspecoes.length + 1,
      codigo: `INS-2026-00${inspecoes.length + 1}`,
      ativo_codigo: ativoCodigo,
      ativo_nome: ativoObj?.nome || ativoCodigo,
      titulo,
      disciplina,
      responsavel: "Eng. Mariana Costa",
      status: "CONCLUIDA",
      data: "04/12/2026",
      nao_conformidades: naoConformes,
    });

    setTitulo("");
    setRespostasChecklist({});
    setMostrandoForm(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Inspeções Técnicas & Checklists</h2>
          <p className="text-sm text-slate-500">
            Planejamento, execução em campo conforme normas ABNT e conversão de não conformidades em ocorrências.
          </p>
        </div>
        <button
          onClick={() => setMostrandoForm(!mostrandoForm)}
          className="bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm px-4 py-2.5 rounded-xl flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          Nova Inspeção Técnica
        </button>
      </div>

      {/* Formulário de Nova Inspeção com Checklist Normativo */}
      {mostrandoForm && (
        <form
          onSubmit={handleSalvar}
          className="bg-white border border-blue-200 rounded-2xl p-6 shadow-sm space-y-5"
        >
          <h3 className="font-bold text-slate-900 flex items-center gap-2">
            <ClipboardList className="w-5 h-5 text-blue-600" />
            Abertura de Vistoria Técnica (Tabela: inspecoes + inspecao_checklist)
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Estrutura / Ativo</label>
              <select
                value={ativoCodigo}
                onChange={(e) => setAtivoCodigo(e.target.value)}
                className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm"
              >
                {ativos.map((a) => (
                  <option key={a.id} value={a.codigo}>
                    {a.codigo} — {a.nome}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Disciplina Técnica</label>
              <select
                value={disciplina}
                onChange={(e) => setDisciplina(e.target.value)}
                className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm"
              >
                <option value="Estrutural">Estrutural (NBR 16747)</option>
                <option value="Elétricas">Instalações Elétricas & SPDA</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Título da Vistoria</label>
              <input
                type="text"
                required
                placeholder="Ex: Vistoria Estrutural Subsolo G2"
                value={titulo}
                onChange={(e) => setTitulo(e.target.value)}
                className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm"
              />
            </div>
          </div>

          {/* Checklist Dinâmico */}
          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-3">
            <span className="text-xs font-bold uppercase text-slate-500 block">
              Checklist Guiado — {modeloAtual.disciplina}
            </span>
            {modeloAtual.itens.map((item) => (
              <div
                key={item.id}
                className="bg-white p-3 rounded-lg border border-slate-200 flex flex-wrap items-center justify-between gap-3"
              >
                <span className="text-sm text-slate-800">{item.descricao}</span>
                <div className="flex gap-1.5 text-xs font-semibold">
                  {["CONFORME", "NAO_CONFORME", "NAO_APLICAVEL"].map((st) => (
                    <button
                      key={st}
                      type="button"
                      onClick={() => setRespostasChecklist({ ...respostasChecklist, [item.id]: st })}
                      className={`px-2.5 py-1 rounded-md border transition ${
                        respostasChecklist[item.id] === st
                          ? st === "NAO_CONFORME"
                            ? "bg-red-600 text-white border-red-600"
                            : "bg-blue-600 text-white border-blue-600"
                          : "bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100"
                      }`}
                    >
                      {st === "CONFORME" ? "Conforme" : st === "NAO_CONFORME" ? "Não Conforme" : "N/A"}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={() => setMostrandoForm(false)}
              className="px-4 py-2 text-sm text-slate-600 hover:bg-slate-100 rounded-lg"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm px-5 py-2 rounded-lg"
            >
              Finalizar e Registrar Inspeção
            </button>
          </div>
        </form>
      )}

      {/* Lista de Inspeções */}
      <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
        <table className="w-full text-left border-collapse text-sm">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200 text-xs uppercase text-slate-500">
              <th className="py-3 px-4">Código</th>
              <th className="py-3 px-4">Estrutura / Título</th>
              <th className="py-3 px-4">Disciplina</th>
              <th className="py-3 px-4">Responsável</th>
              <th className="py-3 px-4">Status</th>
              <th className="py-3 px-4 text-right">Ação</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {inspecoes.map((insp) => (
              <tr key={insp.id} className="hover:bg-slate-50/80">
                <td className="py-3.5 px-4 font-mono font-bold text-slate-800">{insp.codigo}</td>
                <td className="py-3.5 px-4">
                  <strong className="text-slate-900 block">{insp.titulo}</strong>
                  <span className="text-xs text-slate-500">
                    {insp.ativo_codigo} • {insp.ativo_nome} ({insp.data})
                  </span>
                </td>
                <td className="py-3.5 px-4 text-slate-600">{insp.disciplina}</td>
                <td className="py-3.5 px-4 text-slate-700">{insp.responsavel}</td>
                <td className="py-3.5 px-4">
                  {insp.status === "CONCLUIDA" ? (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold bg-emerald-50 text-emerald-700 px-2.5 py-1 rounded-full">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Concluída
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold bg-amber-50 text-amber-700 px-2.5 py-1 rounded-full">
                      <Clock className="w-3.5 h-3.5" /> Rascunho / Em Campo
                    </span>
                  )}
                </td>
                <td className="py-3.5 px-4 text-right">
                  {insp.nao_conformidades > 0 ? (
                    <button
                      onClick={onAbrirAnomalias}
                      className="text-xs font-semibold text-red-600 hover:underline inline-flex items-center gap-1"
                    >
                      <AlertTriangle className="w-3.5 h-3.5" />
                      Ver {insp.nao_conformidades} anomalia
                    </button>
                  ) : (
                    <span className="text-xs text-slate-400">Sem pendências</span>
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