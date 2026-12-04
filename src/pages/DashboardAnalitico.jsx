import { Plus, ClipboardCheck, Calendar, Activity, ArrowUpRight } from "lucide-react";

export default function DashboardAnalitico({
  espaco,
  ativos,
  inspecoes,
  ocorrencias,
  auditoria,
  onNavegar,
}) {
  const concluidas = inspecoes.filter((i) => i.status === "CONCLUIDA").length;
  const rascunhos = inspecoes.filter((i) => i.status !== "CONCLUIDA").length;
  const criticas = ocorrencias.filter((o) => o.severidade_atual === "CRITICA").length;

  const kpis = [
    {
      label: "Estruturas",
      valor: ativos.length,
      detalhe: "Ativas no espaço",
      corValor: "text-slate-950",
      corDetalhe: "text-emerald-700",
      bordaTopo: "border-t-slate-800",
      fundo: "bg-white",
    },
    {
      label: "Inspeções Feitas",
      valor: concluidas,
      detalhe: "Concluídas",
      corValor: "text-blue-700",
      corDetalhe: "text-slate-600",
      bordaTopo: "border-t-blue-600",
      fundo: "bg-white",
    },
    {
      label: "Pendentes / Rasc.",
      valor: rascunhos,
      detalhe: "Aguardando término",
      corValor: "text-amber-600",
      corDetalhe: "text-amber-700",
      bordaTopo: "border-t-amber-500",
      fundo: "bg-white",
    },
    {
      label: "Ocorrências Abertas",
      valor: ocorrencias.length,
      detalhe: "Em tratamento",
      corValor: "text-slate-950",
      corDetalhe: "text-slate-600",
      bordaTopo: "border-t-slate-600",
      fundo: "bg-white",
    },
    {
      label: "Críticas (GUT > 60)",
      valor: criticas,
      detalhe: "Prioridade máxima",
      corValor: "text-red-700",
      corDetalhe: "text-red-700",
      bordaTopo: "border-t-red-600",
      fundo: "bg-red-50/70",
    },
    {
      label: "Resolvidas / Monit.",
      valor: 2,
      detalhe: "Com histórico",
      corValor: "text-emerald-700",
      corDetalhe: "text-emerald-800",
      bordaTopo: "border-t-emerald-600",
      fundo: "bg-emerald-50/70",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Banner Executivo Superior com Borda Lateral Técnica */}
      <div className="bg-[#0B1120] text-white rounded-lg border border-slate-800 border-l-4 border-l-blue-500 p-6 flex flex-wrap items-center justify-between gap-4 shadow-sm">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-widest text-blue-400 block mb-1">
            Painel Executivo • CNPJ {espaco.cnpj}
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
            {espaco.nome}
          </h2>
          <p className="text-sm text-slate-300 mt-1.5 max-w-2xl">
            Controle técnico centralizado com isolamento de dados por espaço de trabalho e rastreabilidade longitudinal.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <button
            onClick={() => onNavegar("ativos")}
            className="bg-white hover:bg-slate-100 text-slate-950 font-bold text-sm px-4 py-2.5 rounded-lg border border-slate-300 flex items-center gap-2 transition"
          >
            <Plus className="w-4 h-4" />
            Nova Estrutura
          </button>
          <button
            onClick={() => onNavegar("inspecoes")}
            className="bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm px-4 py-2.5 rounded-lg flex items-center gap-2 transition shadow-sm"
          >
            <ClipboardCheck className="w-4 h-4" />
            Iniciar Inspeção Técnica
          </button>
        </div>
      </div>

      {/* 6 Cards de KPIs com Borda Superior Estrutural */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {kpis.map((kpi) => (
          <div
            key={kpi.label}
            className={`${kpi.fundo} rounded-lg border border-slate-300 border-t-[3px] ${kpi.bordaTopo} p-4 shadow-[0_1px_3px_rgba(15,23,42,0.06)]`}
          >
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-600 block">
              {kpi.label}
            </span>
            <p className={`text-3xl font-black tracking-tight ${kpi.corValor} my-1.5`}>
              {kpi.valor}
            </p>
            <span className={`text-xs font-semibold ${kpi.corDetalhe} block`}>
              {kpi.detalhe}
            </span>
          </div>
        ))}
      </div>

      {/* Gráficos Analíticos com Cabeçalho Compartimentado */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Gráfico de Barras */}
        <div className="bg-white rounded-lg border border-slate-300 shadow-[0_1px_3px_rgba(15,23,42,0.06)] overflow-hidden">
          <div className="px-5 py-4 bg-slate-50 border-b border-slate-200 flex items-start justify-between gap-2">
            <div>
              <h3 className="text-lg font-extrabold text-slate-950 tracking-tight">
                Inspeções Técnicas por Período (2026)
              </h3>
              <p className="text-sm text-slate-600 mt-0.5">
                Evolução bimestral de vistorias registradas
              </p>
            </div>
            <span className="text-xs font-bold bg-blue-100 text-blue-800 border border-blue-200 px-2.5 py-1 rounded-md shrink-0">
              100% Rastreável
            </span>
          </div>

          <div className="p-5">
            <div className="h-44 flex items-end justify-around gap-3 pt-4 px-2 border-b border-slate-200 pb-2">
              {[
                { p: "Jan/Fev", v: 4 },
                { p: "Mar/Abr", v: 7 },
                { p: "Mai/Jun", v: 6 },
                { p: "Jul/Ago", v: 9 },
                { p: "Set/Out", v: 11 },
                { p: "Nov/Dez", v: 8 },
              ].map((item) => (
                <div key={item.p} className="flex flex-col items-center flex-1">
                  <span className="text-xs font-extrabold text-slate-900 mb-1.5">{item.v}</span>
                  <div
                    style={{ height: `${item.v * 11}px` }}
                    className="w-full max-w-[38px] bg-blue-600 hover:bg-blue-700 rounded-t-md transition-all"
                  />
                </div>
              ))}
            </div>
            <div className="flex justify-around gap-3 px-2 pt-2">
              {["Jan/Fev", "Mar/Abr", "Mai/Jun", "Jul/Ago", "Set/Out", "Nov/Dez"].map((p) => (
                <span key={p} className="text-xs font-bold text-slate-700 flex-1 text-center">
                  {p}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Ocorrências por Disciplina */}
        <div className="bg-white rounded-lg border border-slate-300 shadow-[0_1px_3px_rgba(15,23,42,0.06)] overflow-hidden flex flex-col justify-between">
          <div>
            <div className="px-5 py-4 bg-slate-50 border-b border-slate-200">
              <h3 className="text-lg font-extrabold text-slate-950 tracking-tight">
                Ocorrências por Disciplina / Categoria
              </h3>
              <p className="text-sm text-slate-600 mt-0.5">
                Distribuição de anomalias identificadas nas estruturas
              </p>
            </div>

            <div className="p-5 space-y-4">
              {[
                { nome: "Superestrutura (Fissuras / Concreto)", label: "4 (40%)", w: "w-[40%]", cor: "bg-blue-600" },
                { nome: "Instalações Elétricas (Termografia / QGBT)", label: "3 (30%)", w: "w-[30%]", cor: "bg-amber-500" },
                { nome: "Impermeabilização & Juntas", label: "2 (20%)", w: "w-[20%]", cor: "bg-purple-600" },
                { nome: "Sistemas Hidromecânicos", label: "1 (10%)", w: "w-[10%]", cor: "bg-emerald-600" },
              ].map((d) => (
                <div key={d.nome}>
                  <div className="flex justify-between text-sm font-bold text-slate-800 mb-1.5">
                    <span>{d.nome}</span>
                    <span className="font-mono text-slate-950">{d.label}</span>
                  </div>
                  <div className="w-full h-2.5 bg-slate-200 rounded-sm overflow-hidden">
                    <div className={`h-full ${d.cor} ${d.w}`} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="px-5 py-3.5 bg-slate-50 border-t border-slate-200 flex justify-between items-center text-xs">
            <span className="font-semibold text-slate-600">Base consolidada do espaço ativo</span>
            <button
              onClick={() => onNavegar("anomalias")}
              className="text-blue-700 font-bold hover:underline inline-flex items-center gap-1"
            >
              Ver todas as anomalias <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Rodapé Operacional: Agenda + Auditoria */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Agenda Preventiva */}
        <div className="bg-white rounded-lg border border-slate-300 shadow-[0_1px_3px_rgba(15,23,42,0.06)] overflow-hidden">
          <div className="px-5 py-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
            <div>
              <h3 className="text-lg font-extrabold text-slate-950 tracking-tight flex items-center gap-2">
                <Calendar className="w-5 h-5 text-amber-600" />
                Agenda Preventiva
              </h3>
              <p className="text-sm text-slate-600 mt-0.5">Próximas vistorias e medições programadas</p>
            </div>
          </div>

          <div className="p-5 space-y-3">
            <div className="p-3.5 rounded-md bg-amber-50/70 border border-slate-300 border-l-4 border-l-amber-500 flex justify-between items-start gap-2">
              <div>
                <span className="text-xs font-mono font-bold text-amber-800">05/12/2026</span>
                <p className="text-base font-bold text-slate-950 mt-0.5">
                  Medição Ôhmica SPDA e Aterramento
                </p>
                <span className="text-xs font-medium text-slate-600">
                  EST-001 • Centro Empresarial Atalaia
                </span>
              </div>
              <span className="text-xs font-bold bg-amber-100 text-amber-900 px-2 py-0.5 rounded">
                Preventiva
              </span>
            </div>

            <div className="p-3.5 rounded-md bg-slate-50 border border-slate-300 border-l-4 border-l-blue-600 flex justify-between items-start gap-2">
              <div>
                <span className="text-xs font-mono font-bold text-slate-700">15/12/2026</span>
                <p className="text-base font-bold text-slate-950 mt-0.5">
                  Reavaliação Pilar P-04 (Pós-Escoramento)
                </p>
                <span className="text-xs font-medium text-slate-600">
                  EST-001 • Subsolo Garagem
                </span>
              </div>
              <span className="text-xs font-bold bg-blue-100 text-blue-900 px-2 py-0.5 rounded">
                Monitoramento
              </span>
            </div>
          </div>
        </div>

        {/* Atividades Recentes */}
        <div className="bg-white rounded-lg border border-slate-300 shadow-[0_1px_3px_rgba(15,23,42,0.06)] overflow-hidden">
          <div className="px-5 py-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
            <div>
              <h3 className="text-lg font-extrabold text-slate-950 tracking-tight flex items-center gap-2">
                <Activity className="w-5 h-5 text-blue-600" />
                Atividades Recentes & Rastreabilidade
              </h3>
              <p className="text-sm text-slate-600 mt-0.5">Trilha imutável de ações no banco</p>
            </div>
            <button
              onClick={() => onNavegar("auditoria")}
              className="text-xs text-blue-700 font-bold hover:underline"
            >
              Log completo →
            </button>
          </div>

          <div className="p-5 divide-y divide-slate-200 text-xs">
            {auditoria.slice(0, 4).map((log) => (
              <div
                key={log.id}
                className="flex flex-wrap items-center justify-between gap-2 py-2.5 first:pt-0 last:pb-0"
              >
                <div className="text-slate-800">
                  <strong className="font-bold text-slate-950">{log.usuario}</strong> executou{" "}
                  <code className="bg-slate-100 border border-slate-300 px-1.5 py-0.5 rounded text-slate-900 font-mono font-semibold">
                    {log.acao}
                  </code>{" "}
                  em <strong className="font-bold text-slate-900">{log.alvo}</strong>
                </div>
                <span className="text-slate-500 font-mono font-medium">{log.data}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}