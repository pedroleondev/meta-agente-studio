
import React, { useState, useMemo, useEffect } from 'react';
import { OfferFormData, OfferTime, OfferFormat } from '../types';
import { generateOffer } from '../services/geminiService';
import { 
  Clipboard, 
  Megaphone, 
  Loader2, 
  CheckCircle2, 
  Rocket, 
  Eye, 
  Info, 
  FileText, 
  Edit3, 
  Save, 
  X 
} from 'lucide-react';

const TIMES: OfferTime[] = ['7', '14', '21', '30'];
const FORMATS: OfferFormat[] = ['assinatura', 'pagamento único', 'turma fundadora'];
const DELIVERABLES = [
  { id: 'prompt pronto', label: 'Prompt pronto' },
  { id: 'templates de contexto', label: 'Templates de contexto' },
  { id: 'tutorial curto', label: 'Tutorial curto' },
  { id: 'suporte por X dias', label: 'Suporte por X dias' },
  { id: 'onboarding ao vivo', label: 'Onboarding ao vivo' },
  { id: 'comunidade', label: 'Comunidade' },
  { id: 'e-books', label: 'E-books' },
  { id: 'encontros ao vivo semanal', label: 'Encontros Ao Vivo Semanal' },
  { id: 'mentoria', label: 'Mentoria' },
  { id: 'agente de ia', label: 'Agente de IA' },
  { id: 'método', label: 'Método' },
  { id: 'grupo do whatsapp', label: 'Grupo do Whatsapp' },
  { id: 'planilha', label: 'Planilha' }
];

interface InfoTooltipProps {
  text: string;
  examples?: string[];
}

const InfoTooltip: React.FC<InfoTooltipProps> = ({ text, examples }) => {
  const [isVisible, setIsVisible] = useState(false);

  return (
    <div className="relative inline-flex items-center ml-1">
      <button
        type="button"
        onMouseEnter={() => setIsVisible(true)}
        onMouseLeave={() => setIsVisible(false)}
        className="text-slate-400 hover:text-blue-600 transition-colors focus:outline-none"
      >
        <Info size={14} />
      </button>
      {isVisible && (
        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-64 p-3 bg-slate-800 text-white text-[11px] font-medium leading-relaxed rounded-lg shadow-xl z-30 animate-in fade-in zoom-in-95 duration-200 pointer-events-none">
          <p>{text}</p>
          {examples && examples.length > 0 && (
            <div className="mt-2 pt-2 border-t border-slate-700">
              <span className="text-[10px] text-slate-400 uppercase font-bold block mb-1">Exemplos:</span>
              <ul className="list-disc list-inside space-y-0.5 text-blue-300">
                {examples.map((ex, i) => (
                  <li key={i}>{ex}</li>
                ))}
              </ul>
            </div>
          )}
          <div className="absolute top-full left-1/2 -translate-x-1/2 border-8 border-transparent border-t-slate-800"></div>
        </div>
      )}
    </div>
  );
};

interface TabOfertaProps {
  data: OfferFormData;
  setData: React.Dispatch<React.SetStateAction<OfferFormData>>;
  initialOutput?: string;
  onOutputGenerated?: (text: string) => void;
}

export const TabOferta: React.FC<TabOfertaProps> = ({ data: formData, setData: setFormData, initialOutput = '', onOutputGenerated }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [output, setOutput] = useState(initialOutput);
  const [viewMode, setViewMode] = useState<'edit' | 'preview'>('preview');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setOutput(initialOutput);
  }, [initialOutput]);

  const stats = useMemo(() => {
    if (!output) return { words: 0, chars: 0, lines: 0, tokens: 0 };
    const words = output.trim().split(/\s+/).length;
    const chars = output.length;
    const lines = output.split('\n').length;
    const tokens = Math.ceil(chars / 4);
    return { words, chars, lines, tokens };
  }, [output]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.nome || !formData.persona || !formData.dor) return;
    
    setIsLoading(true);
    try {
      const result = await generateOffer(formData);
      setOutput(result);
      setViewMode('preview');
      if (onOutputGenerated) onOutputGenerated(result);
    } catch (err) {
      alert("Erro ao gerar oferta. Tente novamente.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopy = () => {
    if (!output) return;
    navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const toggleDeliverable = (id: string) => {
    setFormData(prev => ({
      ...prev,
      entregaveis: prev.entregaveis.includes(id) 
        ? prev.entregaveis.filter(item => item !== id)
        : [...prev.entregaveis, id]
    }));
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-[1400px] mx-auto py-8 px-4">
      {/* Form Section */}
      <section className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-100 h-fit">
        <div className="flex items-start gap-4 mb-8">
          <div className="p-3 bg-blue-50 rounded-xl text-blue-600 shrink-0 shadow-sm">
            <Rocket size={28} />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-slate-800 leading-tight">2. Oferta Irresistível</h2>
            <p className="text-xs text-slate-500 font-medium italic mt-1 leading-relaxed">
              "Transforme seu contexto em um produto de alto valor percebido e conversão imediata."
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="flex items-center text-[10px] font-black text-slate-500 mb-2 uppercase tracking-widest">
                Nome do Produto *
                <InfoTooltip text="Dê um nome comercial atraente para sua oferta." />
              </label>
              <input
                type="text"
                required
                placeholder="Ex: Consultoria Express"
                className="w-full px-4 py-3.5 rounded-xl border border-slate-200 bg-white text-slate-900 focus:ring-2 focus:ring-blue-400 focus:border-transparent outline-none transition-all font-medium placeholder:text-slate-300"
                value={formData.nome}
                onChange={e => setFormData({ ...formData, nome: e.target.value })}
              />
            </div>
            <div>
              <label className="flex items-center text-[10px] font-black text-slate-500 mb-2 uppercase tracking-widest">
                Persona *
                <InfoTooltip text="Público específico para esta oferta." />
              </label>
              <input
                type="text"
                required
                placeholder="Ex: Pequenos empresários"
                className="w-full px-4 py-3.5 rounded-xl border border-slate-200 bg-white text-slate-900 focus:ring-2 focus:ring-blue-400 focus:border-transparent outline-none transition-all font-medium placeholder:text-slate-300"
                value={formData.persona}
                onChange={e => setFormData({ ...formData, persona: e.target.value })}
              />
            </div>
          </div>

          <div>
            <label className="flex items-center text-[10px] font-black text-slate-500 mb-2 uppercase tracking-widest">
              Dor Principal
              <InfoTooltip text="Qual problema você resolve?" />
            </label>
            <input
              type="text"
              required
              placeholder="Ex: Falta de organização financeira"
              className="w-full px-4 py-3.5 rounded-xl border border-slate-200 bg-white text-slate-900 focus:ring-2 focus:ring-blue-400 focus:border-transparent outline-none transition-all font-medium placeholder:text-slate-300"
              value={formData.dor}
              onChange={e => setFormData({ ...formData, dor: e.target.value })}
            />
          </div>

          <div>
            <label className="flex items-center text-[10px] font-black text-slate-500 mb-2 uppercase tracking-widest">
              Promessa Mínima
              <InfoTooltip text="O benefício imediato da sua oferta." />
            </label>
            <input
              type="text"
              required
              placeholder="Ex: Organize seu caixa em 7 dias"
              className="w-full px-4 py-3.5 rounded-xl border border-slate-200 bg-white text-slate-900 focus:ring-2 focus:ring-blue-400 focus:border-transparent outline-none transition-all font-medium placeholder:text-slate-300"
              value={formData.promessa}
              onChange={e => setFormData({ ...formData, promessa: e.target.value })}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="flex items-center text-[10px] font-black text-slate-500 mb-2 uppercase tracking-widest">
                Tempo para Resultado
              </label>
              <select
                className="w-full px-4 py-3.5 rounded-xl border border-slate-200 bg-white text-slate-900 focus:ring-2 focus:ring-blue-400 outline-none font-medium cursor-pointer"
                style={{ color: '#0f172a' }}
                value={formData.prazo}
                onChange={e => setFormData({ ...formData, prazo: e.target.value as OfferTime })}
              >
                {TIMES.map(t => <option key={t} value={t} className="text-slate-900 bg-white">{t} dias</option>)}
              </select>
            </div>
            <div>
              <label className="flex items-center text-[10px] font-black text-slate-500 mb-2 uppercase tracking-widest">
                Formato
              </label>
              <select
                className="w-full px-4 py-3.5 rounded-xl border border-slate-200 bg-white text-slate-900 focus:ring-2 focus:ring-blue-400 outline-none font-medium cursor-pointer"
                style={{ color: '#0f172a' }}
                value={formData.formato}
                onChange={e => setFormData({ ...formData, formato: e.target.value as OfferFormat })}
              >
                {FORMATS.map(f => <option key={f} value={f} className="text-slate-900 bg-white">{f.charAt(0).toUpperCase() + f.slice(1)}</option>)}
              </select>
            </div>
          </div>

          <div>
            <label className="flex items-center text-[10px] font-black text-slate-500 mb-2 uppercase tracking-widest">
              Entregáveis
            </label>
            <div className="flex flex-wrap gap-2">
              {DELIVERABLES.map(opt => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => toggleDeliverable(opt.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all border shadow-sm ${
                    formData.entregaveis.includes(opt.id)
                      ? 'bg-blue-600 text-white border-blue-600'
                      : 'bg-white text-slate-500 border-slate-200 hover:border-slate-300'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading || !formData.nome || !formData.persona}
            className="group w-full bg-blue-600 hover:bg-blue-700 disabled:bg-slate-200 text-white font-black py-4 rounded-xl transition-all flex flex-col items-center justify-center shadow-lg shadow-blue-50 active:scale-[0.98]"
          >
            <div className="flex items-center gap-2 text-sm uppercase tracking-[0.1em]">
              {isLoading ? <Loader2 className="animate-spin" size={18} /> : <Megaphone size={18} />}
              {isLoading ? 'Criando Oferta...' : 'Gerar Oferta de Alto Valor'}
            </div>
          </button>
        </form>
      </section>

      {/* Output Section */}
      <section className="flex flex-col h-full max-h-[85vh]">
        <div className="rounded-2xl border border-slate-200 bg-white text-slate-900 shadow-xl flex flex-col h-full overflow-hidden">
          {/* Header Area */}
          <div className="flex flex-col space-y-1.5 p-6 pb-4 flex-shrink-0 border-b border-slate-100 bg-slate-50/50">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="flex-1 min-w-0">
                <div className="tracking-tight text-lg font-bold text-slate-800 flex items-center">
                  <FileText className="mr-2 h-5 w-5 text-blue-600 flex-shrink-0" />
                  <span className="truncate uppercase tracking-tight">Cópia da Oferta</span>
                </div>
                <p className="text-xs text-slate-500 mt-1 font-medium">
                  Roteiro persuasivo e estruturado para vendas de alto impacto
                </p>
              </div>
              
              <div className="flex items-center gap-2 flex-shrink-0">
                <button 
                  onClick={handleCopy}
                  className="inline-flex items-center justify-center gap-2 whitespace-nowrap font-bold transition-colors border border-slate-200 bg-white hover:bg-slate-50 rounded-lg text-[11px] px-3 py-1.5 h-8 shadow-sm active:scale-95 disabled:opacity-50"
                  disabled={!output}
                >
                  {copied ? <CheckCircle2 className="h-3 w-3 text-green-500" /> : <Clipboard className="h-3 w-3" />}
                  {copied ? 'Copiado' : 'Copiar'}
                </button>
                <button 
                  onClick={() => setViewMode(viewMode === 'edit' ? 'preview' : 'edit')}
                  className={`inline-flex items-center justify-center gap-2 whitespace-nowrap font-bold transition-all border-none rounded-lg text-[11px] px-3 py-1.5 h-8 shadow-sm active:scale-95 disabled:opacity-50 text-white ${
                    viewMode === 'preview' 
                      ? 'bg-[#10B981] hover:bg-emerald-600' 
                      : 'bg-[#4D55FF] hover:bg-blue-700'
                  }`}
                  disabled={!output}
                >
                  {viewMode === 'edit' ? <Eye className="h-3 w-3" /> : <Edit3 className="h-3 w-3" />}
                  {viewMode === 'edit' ? 'Preview' : 'Editar'}
                </button>
              </div>
            </div>

            {/* Statistics Pills */}
            <div className="flex flex-wrap gap-2 text-[10px] mt-3">
              <div className="inline-flex items-center rounded-full border border-slate-200 px-2.5 py-0.5 font-bold bg-white text-slate-600">
                {stats.words} palavras
              </div>
              <div className="inline-flex items-center rounded-full border border-slate-200 px-2.5 py-0.5 font-bold bg-white text-slate-600">
                {stats.chars} caracteres
              </div>
              <div className="inline-flex items-center rounded-full border border-slate-200 px-2.5 py-0.5 font-bold bg-white text-slate-600">
                {stats.lines} linhas
              </div>
              <div className="inline-flex items-center rounded-full border border-blue-100 px-2.5 py-0.5 font-bold bg-blue-50 text-blue-700">
                ~{stats.tokens} tokens
              </div>
            </div>
          </div>

          {/* Main Output Box with Internal Scrolling */}
          <div className="p-0 flex-1 flex flex-col min-h-0 relative bg-white">
            {viewMode === 'edit' ? (
              <textarea 
                className="w-full bg-white px-6 py-4 placeholder:text-slate-300 focus:outline-none flex-1 min-h-0 resize-none text-sm font-mono leading-relaxed text-slate-700 selection:bg-blue-100 overflow-y-auto scrollbar-thin scrollbar-thumb-slate-200 border-none"
                placeholder="A oferta gerada aparecerá aqui..."
                style={{ 
                  fontFamily: 'Monaco, Menlo, "JetBrains Mono", monospace',
                  height: '100%',
                  maxHeight: '100%' 
                }}
                value={output}
                onChange={(e) => {
                   setOutput(e.target.value);
                   if (onOutputGenerated) onOutputGenerated(e.target.value);
                }}
              />
            ) : (
              <div className="flex-1 overflow-y-auto px-8 py-6 bg-white scrollbar-thin scrollbar-thumb-slate-200 h-full max-h-full">
                {output ? (
                  <div className="whitespace-pre-wrap font-sans text-slate-700 leading-relaxed selection:bg-blue-100">
                    {output.split('\n').map((line, i) => {
                      if (line.startsWith('# ')) {
                        return <h1 key={i} className="text-2xl font-black text-slate-900 mb-4 mt-6 border-b-2 border-slate-100 pb-2 uppercase tracking-tight">{line.replace('# ', '')}</h1>;
                      }
                      if (line.startsWith('## ')) {
                        return <h2 key={i} className="text-lg font-bold text-blue-700 mb-3 mt-5 border-l-4 border-blue-600 pl-3">{line.replace('## ', '')}</h2>;
                      }
                      if (line.startsWith('--------------------------------')) {
                        return <hr key={i} className="my-8 border-slate-200 border-dashed" />;
                      }
                      if (line.startsWith('👉')) {
                        return <div key={i} className="bg-blue-50 border border-blue-200 p-4 rounded-xl my-4 font-bold text-blue-800 shadow-sm">{line}</div>;
                      }
                      if (line.trim().startsWith('•') || line.trim().startsWith('-')) {
                        return <div key={i} className="ml-4 mb-1 flex gap-2">
                          <span className="text-blue-500 font-bold shrink-0">{line.trim().startsWith('•') ? '•' : '—'}</span>
                          <span>{line.trim().substring(1)}</span>
                        </div>;
                      }
                      return <p key={i} className="mb-2 min-h-[1em]">{line}</p>;
                    })}
                  </div>
                ) : (
                  <div className="h-full flex flex-col items-center justify-center text-slate-400 text-center opacity-60 py-20">
                    <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mb-4">
                      <Megaphone size={24} className="opacity-30" />
                    </div>
                    <p className="max-w-xs text-sm italic">Sua oferta estratégica aparecerá aqui após preencher os dados à esquerda.</p>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Actions Footer */}
          <div className="p-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between gap-4 flex-shrink-0">
            <div className="hidden sm:block flex-1">
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">
                Framework: Oferta Irresistível / OMI-PRO
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
