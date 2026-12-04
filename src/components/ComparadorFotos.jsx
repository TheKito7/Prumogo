import { useState } from "react";
import { MoveHorizontal, Camera, Ruler } from "lucide-react";

export default function ComparadorFotos({ registroAntes, registroDepois }) {
  const [posicao, setPosicao] = useState(50);

  return (
    <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
      {/* Cabeçalho técnico */}
      <div className="px-4 py-3 bg-slate-900 text-white flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-sm font-medium">
          <Camera className="w-4 h-4 text-amber-400" />
          <span>Comparador Temporal de Evolução</span>
        </div>
        <div className="flex items-center gap-3 text-xs text-slate-300">
          <span>Ângulo: {registroDepois.evidencia.angulo_captura}</span>
          <span>•</span>
          <span>Distância: {registroDepois.evidencia.distancia_m}</span>
        </div>
      </div>

      {/* Área da Cortina Interativa */}
      <div className="relative w-full h-[380px] select-none overflow-hidden bg-slate-950">
        {/* Imagem DEPOIS (Fundo completo) */}
        <img
          src={registroDepois.evidencia.url}
          alt="Depois"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <span className="absolute top-3 right-3 bg-red-600/90 text-white text-xs font-semibold px-2.5 py-1 rounded-md shadow">
          DEPOIS • {registroDepois.data} ({registroDepois.medida_valor} {registroDepois.medida_unidade})
        </span>

        {/* Imagem ANTES (Recortada pela posição do slider) */}
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - posicao}% 0 0)` }}
        >
          <img
            src={registroAntes.evidencia.url}
            alt="Antes"
            className="w-full h-full object-cover"
          />
          <span className="absolute top-3 left-3 bg-slate-900/90 text-white text-xs font-semibold px-2.5 py-1 rounded-md shadow">
            ANTES • {registroAntes.data} ({registroAntes.medida_valor} {registroAntes.medida_unidade})
          </span>
        </div>

        {/* Linha divisória e botão central */}
        <div
          className="absolute top-0 bottom-0 w-0.5 bg-amber-400 shadow-[0_0_10px_rgba(0,0,0,0.8)] pointer-events-none"
          style={{ left: `${posicao}%` }}
        >
          <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-9 h-9 rounded-full bg-amber-500 text-slate-950 flex items-center justify-center shadow-lg border-2 border-white">
            <MoveHorizontal className="w-5 h-5" />
          </div>
        </div>

        {/* Controle deslizante invisível sobre toda a área */}
        <input
          type="range"
          min="0"
          max="100"
          value={posicao}
          onChange={(e) => setPosicao(Number(e.target.value))}
          aria-label="Deslizar comparação entre antes e depois"
          className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize"
        />
      </div>

      {/* Rodapé comparativo de medição */}
      <div className="p-4 bg-slate-50 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm">
        <div className="bg-white p-3 rounded-lg border border-slate-200">
          <span className="text-xs text-slate-500 block">Medição Inicial ({registroAntes.data})</span>
          <strong className="text-slate-800 text-base flex items-center gap-1.5 mt-0.5">
            <Ruler className="w-4 h-4 text-slate-400" />
            {registroAntes.medida_valor} {registroAntes.medida_unidade}
          </strong>
        </div>

        <div className="bg-white p-3 rounded-lg border border-slate-200">
          <span className="text-xs text-slate-500 block">Medição Atual ({registroDepois.data})</span>
          <strong className="text-red-600 text-base flex items-center gap-1.5 mt-0.5">
            <Ruler className="w-4 h-4 text-red-500" />
            {registroDepois.medida_valor} {registroDepois.medida_unidade}
          </strong>
        </div>

        <div className="bg-amber-50 p-3 rounded-lg border border-amber-200">
          <span className="text-xs text-amber-800 block">Variação da Patologia</span>
          <strong className="text-amber-900 text-base block mt-0.5">
            +{(registroDepois.medida_valor - registroAntes.medida_valor).toFixed(2)} {registroDepois.medida_unidade} (GUT {registroAntes.indice_gut} → {registroDepois.indice_gut})
          </strong>
        </div>
      </div>
    </div>
  );
}