import { useState, useMemo } from "react";
import { QRCodeSVG } from "qrcode.react";
import {
  LayoutDashboard,
  Building2,
  BookOpenCheck,
  ClipboardCheck,
  AlertTriangle,
  FileText,
  UserCheck,
  Briefcase,
  ShieldAlert,
  Search,
  Bell,
  RefreshCw,
  CheckCircle2,
  Printer,
  X,
  ArrowRight,
} from "lucide-react";
import { mockPrumo } from "./data/mockPrumo";
import DashboardAnalitico from "./pages/DashboardAnalitico";
import InspecoesArea from "./pages/InspecoesArea";
import PerfilProfissional from "./pages/PerfilProfissional";
import ComparadorFotos from "./components/ComparadorFotos";

export default function App() {
  const [aba, setAba] = useState("dashboard");
  const [espacoId, setEspacoId] = useState(1);
  const [busca, setBusca] = useState("");
  const [buscaFocada, setBuscaFocada] = useState(false);
  const [inspecoes, setInspecoes] = useState(mockPrumo.inspecoes);
  const [membros, setMembros] = useState(mockPrumo.espacos[0].membros);
  const [auditoria, setAuditoria] = useState(mockPrumo.auditoriaInicial);

  const espacoAtual = mockPrumo.espacos.find((e) => e.id === espacoId) || mockPrumo.espacos[0];
  const profLogado = membros[0];
  const ativoPrincipal = mockPrumo.ativos[0];
  const ocorrenciaPrincipal = mockPrumo.ocorrencias[0];

  const registrarLog = (acao, alvo) => {
    setAuditoria((prev) => [
      {
        id: prev.length + 1,
        usuario: profLogado.nome,
        acao,
        alvo,
        data: new Date().toISOString().slice(0, 19).replace("T", " "),
      },
      ...prev,
    ]);
  };

  // Índice unificado da Pesquisa Global
  const resultadosBusca = useMemo(() => {
    const termo = busca.trim().toLowerCase();
    if (!termo) return [];

    const lista = [];

    mockPrumo.ativos.forEach((a) => {
      if (
        a.codigo.toLowerCase().includes(termo) ||
        a.nome.toLowerCase().includes(termo) ||
        a.cidade.toLowerCase().includes(termo)
      ) {
        lista.push({
          chave: `ativo-${a.id}`,
          tipo: "ESTRUTURA",
          corBadge: "bg-slate-900 text-white",
          codigo: a.codigo,
          titulo: a.nome,
          subtitulo: `${a.tipo} • ${a.cidade}/${a.uf}`,
          destino: "ativos",
        });
      }

      a.elementos.forEach((el) => {
        if (
          el.codigo_qr.toLowerCase().includes(termo) ||
          el.nome.toLowerCase().includes(termo) ||
          el.localizacao.toLowerCase().includes(termo)
        ) {
          lista.push({
            chave: `el-${el.id}`,
            tipo: "QR CODE",
            corBadge: "bg-blue-100 text-blue-900",
            codigo: el.codigo_qr,
            titulo: el.nome,
            subtitulo: `${a.codigo} • ${el.localizacao}`,
            destino: "ativos",
          });
        }
      });
    });

    inspecoes.forEach((i) => {
      if (
        i.codigo.toLowerCase().includes(termo) ||
        i.titulo.toLowerCase().includes(termo) ||
        i.ativo_codigo.toLowerCase().includes(termo) ||
        i.disciplina.toLowerCase().includes(termo)
      ) {
        lista.push({
          chave: `insp-${i.id}`,
          tipo: "INSPEÇÃO",
          corBadge: "bg-emerald-100 text-emerald-900",
          codigo: i.codigo,
          titulo: i.titulo,
          subtitulo: `${i.ativo_codigo} • ${i.data} (${i.status})`,
          destino: "inspecoes",
        });
      }
    });

    mockPrumo.ocorrencias.forEach((o) => {
      if (
        o.codigo.toLowerCase().includes(termo) ||
        o.titulo.toLowerCase().includes(termo) ||
        o.elemento_nome.toLowerCase().includes(termo)
      ) {
        lista.push({
          chave: `oc-${o.id}`,
          tipo: "OCORRÊNCIA",
          corBadge: "bg-red-100 text-red-900",
          codigo: o.codigo,
          titulo: o.titulo,
          subtitulo: `${o.elemento_nome} • Severidade ${o.severidade_atual}`,
          destino: "anomalias",
        });
      }
    });

    membros.forEach((m) => {
      if (
        m.nome.toLowerCase().includes(termo) ||
        m.numero_registro.toLowerCase().includes(termo) ||
        m.conselho.toLowerCase().includes(termo)
      ) {
        lista.push({
          chave: `prof-${m.id}`,
          tipo: "PROFISSIONAL",
          corBadge: "bg-amber-100 text-amber-900",
          codigo: `${m.conselho}-${m.uf_registro} ${m.numero_registro}`,
          titulo: m.nome,
          subtitulo: m.titulo_profissional,
          destino: "perfil",
        });
      }
    });

    return lista;
  }, [busca, inspecoes, membros]);

  const handleSelecionarResultado = (item) => {
    setAba(item.destino);
    setBusca("");
    setBuscaFocada(false);
    registrarLog("PESQUISA_GLOBAL", `${item.codigo} (${item.tipo})`);
  };

  const handleCriarInspecao = (nova) => {
    setInspecoes([nova, ...inspecoes]);
    registrarLog("FINALIZOU_INSPECAO", `${nova.codigo} (${nova.ativo_codigo})`);
  };

  const handleCadastrarProfissional = (novo) => {
    setMembros([...membros, novo]);
    registrarLog("CADASTROU_PROFISSIONAL", `${novo.nome} (${novo.conselho}-${novo.uf_registro})`);
  };

  const menuGrupos = [
    {
      titulo: "VISÃO EXECUTIVA",
      itens: [{ id: "dashboard", label: "Dashboard Analítico", icon: LayoutDashboard }],
    },
    {
      titulo: "ATIVOS & RASTREABILIDADE",
      itens: [
        { id: "ativos", label: "Estruturas & Prontuário", icon: Building2 },
        { id: "checklists", label: "Checklists & Normas", icon: BookOpenCheck },
      ],
    },
    {
      titulo: "OPERAÇÃO & MANUTENÇÃO",
      itens: [
        {
          id: "inspecoes",
          label: "Inspeções Técnicas",
          icon: ClipboardCheck,
          badge: "1 rasc.",
          badgeCor: "bg-amber-500/20 text-amber-300 border border-amber-500/40",
        },
        {
          id: "anomalias",
          label: "Anomalias & Antes/Depois",
          icon: AlertTriangle,
          badge: "1",
          badgeCor: "bg-amber-500 text-slate-950",
        },
        { id: "laudos", label: "Laudos Técnicos", icon: FileText },
      ],
    },
    {
      titulo: "IDENTIDADE & GOVERNANÇA",
      itens: [
        { id: "perfil", label: "Perfil Profissional", icon: UserCheck },
        { id: "espacos", label: "Empresas & Espaços", icon: Briefcase },
        { id: "auditoria", label: "Auditoria & LGPD", icon: ShieldAlert },
      ],
    },
  ];

  const tituloAbaAtual =
    menuGrupos.flatMap((g) => g.itens).find((i) => i.id === aba)?.label || "Dashboard Analítico";

  return (
    <div className="min-h-screen bg-[#EEF2F6] text-slate-950 flex">
      {/* SIDEBAR ESCURA FIXA NA ALTURA DA TELA */}
      <aside className="w-64 h-screen sticky top-0 bg-[#0B1120] text-slate-200 border-r border-slate-800 flex flex-col justify-between shrink-0 print:hidden">
        <div className="overflow-y-auto">
          {/* Logo */}
          <div className="px-5 py-4 flex items-center gap-3 border-b border-slate-800">
            <div className="w-9 h-9 rounded-lg bg-blue-600 text-white font-black flex items-center justify-center text-lg shadow">
              P
            </div>
            <div>
              <h1 className="text-white font-extrabold text-lg leading-none tracking-tight">
                PrumoGo!
              </h1>
              <span className="text-[10px] tracking-wider text-slate-400 font-bold block mt-1">
                ENGENHARIA & RASTREABILIDADE
              </span>
            </div>
          </div>

          {/* Seletor Espaço de Trabalho N:N */}
          <div className="p-4 border-b border-slate-800 bg-slate-900/40">
            <div className="flex justify-between items-center text-[10px] font-extrabold tracking-wider text-slate-400 mb-1.5">
              <span>ESPAÇO DE TRABALHO (N:N)</span>
              <button onClick={() => setAba("espacos")} className="text-blue-400 hover:underline">
                Gerenciar
              </button>
            </div>
            <select
              value={espacoId}
              onChange={(e) => {
                setEspacoId(Number(e.target.value));
                registrarLog("ALTEROU_ESPACO_TRABALHO", `Espaço ID ${e.target.value}`);
              }}
              className="w-full bg-slate-950 border border-slate-700 text-white text-xs font-bold rounded-md px-2.5 py-2 focus:outline-none focus:border-blue-500"
            >
              {mockPrumo.espacos.map((esp) => (
                <option key={esp.id} value={esp.id}>
                  {esp.nome}
                </option>
              ))}
            </select>
            <div className="flex items-center justify-between mt-2 text-[11px]">
              <span className="text-slate-300 font-medium truncate">{espacoAtual.papelUsuario}</span>
              <span className="bg-slate-800 border border-slate-700 text-slate-200 px-2 py-0.5 rounded text-[10px] font-bold">
                {membros.length} membro(s)
              </span>
            </div>
          </div>

          {/* Menu Navegação */}
          <nav className="p-3 space-y-4">
            {menuGrupos.map((grupo) => (
              <div key={grupo.titulo}>
                <span className="px-3 text-[10px] font-extrabold tracking-wider text-slate-400 block mb-1.5">
                  {grupo.titulo}
                </span>
                <div className="space-y-0.5">
                  {grupo.itens.map((item) => {
                    const Icon = item.icon;
                    const ativo = aba === item.id;
                    return (
                      <button
                        key={item.id}
                        onClick={() => setAba(item.id)}
                        className={`w-full flex items-center justify-between px-3 py-2 rounded-md text-xs transition ${
                          ativo
                            ? "bg-blue-600 text-white font-bold shadow-sm"
                            : "text-slate-300 font-medium hover:bg-slate-900 hover:text-white"
                        }`}
                      >
                        <span className="flex items-center gap-2.5">
                          <Icon className="w-4 h-4 shrink-0" />
                          {item.label}
                        </span>
                        {item.badge && (
                          <span className={`text-[10px] font-extrabold px-1.5 py-0.5 rounded ${item.badgeCor}`}>
                            {item.badge}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </nav>
        </div>

        {/* Rodapé Profissional Logado */}
        <div
          onClick={() => setAba("perfil")}
          className="p-3.5 border-t border-slate-800 bg-slate-950/60 flex items-center gap-3 cursor-pointer hover:bg-slate-900 transition shrink-0"
        >
          <div className="w-9 h-9 rounded-md bg-blue-600/20 border border-blue-500/50 text-blue-300 font-extrabold text-xs flex items-center justify-center shrink-0">
            {profLogado.iniciais}
          </div>
          <div className="min-w-0">
            <p className="text-xs font-bold text-white truncate flex items-center gap-1">
              {profLogado.nome}
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
            </p>
            <span className="text-[11px] font-mono text-slate-300 block">
              {profLogado.conselho}-{profLogado.uf_registro} {profLogado.numero_registro}
            </span>
          </div>
        </div>
      </aside>

      {/* ÁREA DIREITA (TOPBAR + CONTEÚDO) */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* TOPBAR BRANCA COM PESQUISA FUNCIONAL */}
        <header className="h-15 bg-white border-b border-slate-300 px-6 py-2.5 flex items-center justify-between gap-4 sticky top-0 z-30 print:hidden">
          <div className="flex items-center gap-2 text-xs">
            <span className="text-blue-700 font-bold">{espacoAtual.nome}</span>
            <span className="text-slate-400 font-bold">›</span>
            <span className="font-extrabold text-slate-950 text-sm">{tituloAbaAtual}</span>
          </div>

          {/* Campo de Pesquisa Global Interativo */}
          <div className="relative flex-1 max-w-lg">
            <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={busca}
              onFocus={() => setBuscaFocada(true)}
              onBlur={() => setTimeout(() => setBuscaFocada(false), 180)}
              onChange={(e) => {
                setBusca(e.target.value);
                setBuscaFocada(true);
              }}
              placeholder="Pesquisar código ou nome (EST-001, INS-2026, OCR-001, Pilar)..."
              className="w-full bg-slate-100 border border-slate-300 rounded-lg pl-9 pr-8 py-2 text-xs font-medium text-slate-950 placeholder:text-slate-500 focus:outline-none focus:bg-white focus:border-blue-600 focus:ring-2 focus:ring-blue-600/15"
            />
            {busca && (
              <button
                type="button"
                onClick={() => setBusca("")}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-900"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}

            {/* Dropdown de Resultados da Pesquisa Global */}
            {buscaFocada && busca.trim().length > 0 && (
              <div className="absolute left-0 right-0 mt-1.5 bg-white border border-slate-300 rounded-lg shadow-xl overflow-hidden z-50">
                <div className="px-3 py-2 bg-slate-50 border-b border-slate-200 flex justify-between items-center text-[11px] font-bold text-slate-600">
                  <span>RESULTADOS DA PESQUISA GLOBAL</span>
                  <span>{resultadosBusca.length} encontrado(s)</span>
                </div>

                {resultadosBusca.length === 0 ? (
                  <div className="p-4 text-xs text-slate-600 text-center">
                    Nenhum ativo, inspeção ou ocorrência encontrado para{" "}
                    <strong className="text-slate-950">"{busca}"</strong>.
                  </div>
                ) : (
                  <div className="max-h-72 overflow-y-auto divide-y divide-slate-200">
                    {resultadosBusca.map((item) => (
                      <button
                        key={item.chave}
                        type="button"
                        onMouseDown={() => handleSelecionarResultado(item)}
                        className="w-full text-left px-3.5 py-2.5 hover:bg-blue-50/70 flex items-center justify-between gap-3 transition"
                      >
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <span className={`text-[10px] font-extrabold px-1.5 py-0.5 rounded ${item.corBadge}`}>
                              {item.tipo}
                            </span>
                            <span className="text-xs font-mono font-bold text-slate-900">
                              {item.codigo}
                            </span>
                          </div>
                          <p className="text-sm font-bold text-slate-950 truncate mt-0.5">
                            {item.titulo}
                          </p>
                          <span className="text-xs text-slate-600 block truncate">
                            {item.subtitulo}
                          </span>
                        </div>
                        <ArrowRight className="w-4 h-4 text-blue-600 shrink-0" />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="flex items-center gap-2.5">
            <span className="hidden sm:inline-flex items-center gap-1.5 text-xs font-bold bg-emerald-50 text-emerald-800 border border-emerald-300 px-3 py-1.5 rounded-md">
              <span className="w-2 h-2 rounded-full bg-emerald-600" />
              Online • Sincronizado
            </span>
            <button
              onClick={() => setAba("anomalias")}
              title="Notificações de Ocorrências"
              className="p-2 text-slate-700 hover:bg-slate-100 border border-slate-300 rounded-md relative"
            >
              <Bell className="w-4 h-4" />
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-amber-500 text-slate-950 text-[10px] font-black rounded-full flex items-center justify-center">
                3
              </span>
            </button>
            <button
              onClick={() => registrarLog("SINCRONIZACAO_MANUAL", espacoAtual.nome)}
              className="p-2 text-slate-700 hover:bg-slate-100 border border-slate-300 rounded-md"
              title="Sincronizar"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
          </div>
        </header>

        {/* CONTEÚDO DINÂMICO */}
        <main className="p-6 max-w-7xl w-full mx-auto flex-1">
          {aba === "dashboard" && (
            <DashboardAnalitico
              espaco={espacoAtual}
              ativos={mockPrumo.ativos}
              inspecoes={inspecoes}
              ocorrencias={mockPrumo.ocorrencias}
              auditoria={auditoria}
              onNavegar={setAba}
            />
          )}

          {aba === "inspecoes" && (
            <InspecoesArea
              ativos={mockPrumo.ativos}
              inspecoes={inspecoes}
              checklistsModelo={mockPrumo.checklistsModelo}
              onCriarInspecao={handleCriarInspecao}
              onAbrirAnomalias={() => setAba("anomalias")}
            />
          )}

          {aba === "perfil" && (
            <PerfilProfissional
              membros={membros}
              onCadastrarProfissional={handleCadastrarProfissional}
            />
          )}

          {aba === "anomalias" && (
            <div className="space-y-6">
              <div className="bg-white border border-slate-300 border-l-4 border-l-red-600 rounded-lg p-5 flex flex-wrap justify-between items-center gap-4 shadow-sm">
                <div>
                  <span className="text-xs font-mono font-bold bg-slate-900 text-white px-2.5 py-0.5 rounded">
                    {ocorrenciaPrincipal.codigo}
                  </span>
                  <h2 className="text-xl font-extrabold text-slate-950 mt-1.5">
                    {ocorrenciaPrincipal.titulo}
                  </h2>
                  <p className="text-sm text-slate-600 mt-0.5">
                    {ocorrenciaPrincipal.elemento_nome} • {ocorrenciaPrincipal.descricao_localizacao}
                  </p>
                </div>
                <div className="bg-red-50 border border-red-300 px-4 py-2.5 rounded-lg text-right">
                  <span className="text-xs font-bold text-red-800 block">Matriz GUT Atual</span>
                  <strong className="text-2xl font-black text-red-700">64 / 125 (CRÍTICA)</strong>
                </div>
              </div>

              <ComparadorFotos
                registroAntes={ocorrenciaPrincipal.registros[0]}
                registroDepois={ocorrenciaPrincipal.registros[1]}
              />
            </div>
          )}

          {aba === "ativos" && (
            <div className="bg-white border border-slate-300 rounded-lg overflow-hidden shadow-sm">
              <div className="px-5 py-4 bg-slate-50 border-b border-slate-200">
                <h2 className="text-lg font-extrabold text-slate-950">
                  Prontuário & Passaporte QR Code — {ativoPrincipal.nome}
                </h2>
                <p className="text-sm text-slate-600">
                  Etiquetas físicas geradas pela trigger <code className="font-mono text-xs">trg_elementos_gera_qr</code>
                </p>
              </div>
              <div className="p-5 grid grid-cols-1 md:grid-cols-3 gap-4">
                {ativoPrincipal.elementos.map((el) => (
                  <div
                    key={el.id}
                    className="border border-slate-300 border-t-[3px] border-t-blue-600 rounded-lg p-4 flex items-center gap-4 bg-white"
                  >
                    <QRCodeSVG value={`https://prumogo.app/el/${el.codigo_qr}`} size={72} />
                    <div>
                      <span className="text-[11px] font-mono font-bold bg-blue-50 border border-blue-200 text-blue-800 px-2 py-0.5 rounded">
                        {el.codigo_qr}
                      </span>
                      <h3 className="font-extrabold text-base text-slate-950 mt-1">{el.nome}</h3>
                      <p className="text-xs font-medium text-slate-600">{el.localizacao}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {aba === "checklists" && (
            <div className="space-y-4">
              <div>
                <h2 className="text-xl font-extrabold text-slate-950">Checklists & Normas Técnicas</h2>
                <p className="text-sm text-slate-600">Modelos padronizados aplicados nas inspeções em campo</p>
              </div>
              {mockPrumo.checklistsModelo.map((chk) => (
                <div key={chk.id} className="bg-white border border-slate-300 rounded-lg overflow-hidden">
                  <div className="px-5 py-3.5 bg-slate-50 border-b border-slate-200">
                    <h3 className="text-base font-extrabold text-blue-800">{chk.disciplina}</h3>
                  </div>
                  <ul className="p-5 space-y-2.5 text-sm font-medium text-slate-800">
                    {chk.itens.map((i) => (
                      <li key={i.id} className="flex items-center justify-between border-b border-slate-200 pb-2.5 last:border-0 last:pb-0">
                        <span>{i.descricao}</span>
                        {i.obrigatorio && (
                          <span className="text-xs font-bold bg-amber-100 text-amber-900 border border-amber-300 px-2 py-0.5 rounded">
                            Obrigatório
                          </span>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}

          {aba === "laudos" && (
            <div className="space-y-4">
              <div className="flex justify-end print:hidden">
                <button
                  onClick={() => window.print()}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 rounded-lg text-sm font-bold flex items-center gap-2"
                >
                  <Printer className="w-4 h-4" /> Imprimir / Exportar PDF
                </button>
              </div>
              <div className="bg-white border border-slate-400 rounded-lg p-8 max-w-4xl mx-auto space-y-6 shadow-sm">
                <div className="border-b-2 border-slate-950 pb-4 flex justify-between">
                  <div>
                    <span className="text-xs font-extrabold text-blue-700 uppercase tracking-wider">
                      Laudo Técnico Oficial
                    </span>
                    <h2 className="text-2xl font-black text-slate-950 mt-1">{ativoPrincipal.nome}</h2>
                    <p className="text-xs font-medium text-slate-600">
                      {espacoAtual.nome} • CNPJ {espacoAtual.cnpj}
                    </p>
                  </div>
                  <div className="text-right text-xs">
                    <p className="font-mono font-bold text-slate-950">{ativoPrincipal.codigo}</p>
                    <p className="text-emerald-700 font-extrabold mt-1">STATUS: APROVADO</p>
                  </div>
                </div>
                <p className="text-sm text-slate-800 leading-relaxed">
                  <strong className="text-slate-950">Ocorrência {ocorrenciaPrincipal.codigo}:</strong>{" "}
                  {ocorrenciaPrincipal.titulo}. Evolução dimensional de 0,30 mm para 0,85 mm (Índice GUT 64).
                </p>
                <div className="pt-6 border-t border-slate-300 flex justify-between items-center">
                  <div>
                    <strong className="text-base font-extrabold text-slate-950 block">{profLogado.nome}</strong>
                    <span className="text-xs font-medium text-slate-600">
                      {profLogado.conselho}-{profLogado.uf_registro} {profLogado.numero_registro} • Registro Verificado
                    </span>
                  </div>
                  <QRCodeSVG value={`LAUDO-${ativoPrincipal.codigo}`} size={64} />
                </div>
              </div>
            </div>
          )}

          {(aba === "espacos" || aba === "auditoria") && (
            <div className="bg-white border border-slate-300 rounded-lg overflow-hidden">
              <div className="px-5 py-4 bg-slate-50 border-b border-slate-200">
                <h2 className="text-lg font-extrabold text-slate-950">
                  {aba === "espacos" ? "Empresas & Espaços de Trabalho (N:N)" : "Log de Auditoria & Rastreabilidade LGPD"}
                </h2>
              </div>
              <div className="p-5 divide-y divide-slate-200">
                {auditoria.map((l) => (
                  <div key={l.id} className="text-xs py-2.5 first:pt-0 last:pb-0 flex justify-between">
                    <span className="text-slate-800">
                      <strong className="font-bold text-slate-950">{l.usuario}</strong> —{" "}
                      <code className="bg-slate-100 border border-slate-300 px-1.5 py-0.5 rounded font-mono font-semibold">
                        {l.acao}
                      </code>{" "}
                      ({l.alvo})
                    </span>
                    <span className="text-slate-500 font-mono">{l.data}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}