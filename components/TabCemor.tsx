
import React, { useState, useMemo, useEffect } from 'react';
import { CemorFormData, Objective, ReviewFrequency } from '../types';
import { generateCemorPrompt } from '../services/geminiService';
import { 
  Clipboard, 
  Send, 
  Loader2, 
  CheckCircle2, 
  ShieldCheck, 
  Info, 
  Eye, 
  FileText, 
  Edit3, 
  Save, 
  X 
} from 'lucide-react';

const OBJECTIVES: Objective[] = [
  'economizar tempo',
  'economizar dinheiro',
  'ganhar clareza',
  'ganhar performance',
  'reduzir erro',
  'cuidado/saúde',
  'outro'
];

const REVISIONS: ReviewFrequency[] = [
  'diária',
  'semanal',
  'mensal',
  'por evento',
  'outro'
];

const INPUT_OPTIONS = [
  { id: 'texto', label: 'Texto' },
  { id: 'áudio', label: 'Áudio' },
  { id: 'imagem', label: 'Imagem' },
  { id: 'planilha/arquivo', label: 'Planilha/Arquivo' },
  { id: 'links', label: 'Links' }
];

interface InfoTooltipProps {
  text: string;
  examples?: string[];
}

const InfoTooltip: React.FC<InfoTooltipProps> = ({ text, examples }) => {
  const [isVisible, setIsVisible] = useState(false);

  return (
    <div className="relative inline-flex items-center ml-1.5">
      <button
        type="button"
        onMouseEnter={() => setIsVisible(true)}
        onMouseLeave={() => setIsVisible(false)}
        className="text-slate-400 hover:text-blue-600 transition-colors focus:outline-none"
      >
        <Info size={16} />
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

interface TabCemorProps {
  data: CemorFormData;
  setData: React.Dispatch<React.SetStateAction<CemorFormData>>;
  initialOutput?: string;
  onGenerated: (data: CemorFormData, output: string) => void;
}

export const TabCemor: React.FC<TabCemorProps> = ({ data: formData, setData: setFormData, initialOutput = '', onGenerated }) => {
  const [customRevisao, setCustomRevisao] = useState('');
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
    if (!formData.tema) return;
    
    setIsLoading(true);
    try {
      const finalData = {
        ...formData,
        revisao: formData.revisao === 'outro' ? (customRevisao as any) : formData.revisao
      };
      const prompt = await generateCemorPrompt(finalData);
      setOutput(prompt);
      setViewMode('preview');
      onGenerated(finalData, prompt); 
    } catch (err) {
      alert("Erro ao gerar prompt. Verifique sua conexão.");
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

  const toggleInput = (id: string) => {
    setFormData(prev => ({
      ...prev,
      entradas: prev.entradas.includes(id) 
        ? prev.entradas.filter(item => item !== id)
        : [...prev.entradas, id]
    }));
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-[1400px] mx-auto py-8 px-4">
      {/* Form Section */}
      <section className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-100 h-fit">
        <div className="flex items-start gap-4 mb-8">
          <div className="p-3 bg-blue-50 rounded-xl text-blue-600 shrink-0 shadow-sm">
            <ShieldCheck size={28} />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-slate-800 leading-tight">1. Criar Contexto</h2>
            <p className="text-xs text-slate-500 font-medium italic mt-1 leading-relaxed">
              "Um contexto bem definido evita respostas genéricas e permite que a IA atue como um agente especializado."
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="flex items-center text-[10px] font-black text-slate-500 mb-2 uppercase tracking-widest">
              Tema do Contexto *
              <InfoTooltip text="Dê um nome claro para o contexto ou tema do agente." />
            </label>
            <input
              type="text"
              required
              placeholder="Ex: Consultor de Finanças Pessoais"
              className="w-full px-4 py-3.5 rounded-xl border border-slate-200 bg-white text-slate-900 focus:ring-2 focus:ring-blue-400 focus:border-transparent outline-none transition-all font-medium placeholder:text-slate-300"
              value={formData.tema}
              onChange={e => setFormData({ ...formData, tema: e.target.value })}
            />
          </div>

          <div>
            <label className="flex items-center text-[10px] font-black text-slate-500 mb-2 uppercase tracking-widest">
              Para quem é esse contexto? (Persona)
              <InfoTooltip text="Defina o público-alvo ou o usuário que irá interagir com este agente." />
            </label>
            <textarea
              placeholder="Ex: Empreendedores digitais que buscam automação..."
              className="w-full px-4 py-3.5 rounded-xl border border-slate-200 bg-white text-slate-900 focus:ring-2 focus:ring-blue-400 focus:border-transparent outline-none h-28 resize-y transition-all font-medium placeholder:text-slate-300"
              value={formData.persona}
              onChange={e => setFormData({ ...formData, persona: e.target.value })}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="flex items-center text-[10px] font-black text-slate-500 mb-2 uppercase tracking-widest">
                Objetivo Principal
                <InfoTooltip text="O que este agente deve realizar como prioridade?" />
              </label>
              <select
                className="w-full px-4 py-3.5 rounded-xl border border-slate-200 bg-white text-slate-900 focus:ring-2 focus:ring-blue-400 outline-none font-medium cursor-pointer"
                style={{ color: '#0f172a' }}
                value={formData.objetivo}
                onChange={e => setFormData({ ...formData, objetivo: e.target.value as Objective })}
              >
                {OBJECTIVES.map(opt => (
                  <option key={opt} value={opt} className="text-slate-900 bg-white">
                    {opt.charAt(0).toUpperCase() + opt.slice(1)}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="flex items-center text-[10px] font-black text-slate-500 mb-2 uppercase tracking-widest">
                Frequência de Revisão
                <InfoTooltip text="Com que frequência o contexto deve ser atualizado ou revisado?" />
              </label>
              <select
                className="w-full px-4 py-3.5 rounded-xl border border-slate-200 bg-white text-slate-900 focus:ring-2 focus:ring-blue-400 outline-none font-medium cursor-pointer"
                style={{ color: '#0f172a' }}
                value={formData.revisao}
                onChange={e => setFormData({ ...formData, revisao: e.target.value as ReviewFrequency })}
              >
                {REVISIONS.map(opt => (
                  <option key={opt} value={opt} className="text-slate-900 bg-white">
                    {opt.charAt(0).toUpperCase() + opt.slice(1)}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="flex items-center text-[10px] font-black text-slate-500 mb-2 uppercase tracking-widest">
              Entradas Disponíveis
              <InfoTooltip text="Quais tipos de dados o agente poderá processar neste contexto?" />
            </label>
            <div className="flex flex-wrap gap-2">
              {INPUT_OPTIONS.map(opt => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => toggleInput(opt.id)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all border shadow-sm ${
                    formData.entradas.includes(opt.id)
                      ? 'bg-blue-600 text-white border-blue-600'
                      : 'bg-white text-slate-500 border-slate-200 hover:border-slate-300'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="flex items-center text-[10px] font-black text-slate-500 mb-2 uppercase tracking-widest">
              Limitações e Cuidados
              <InfoTooltip text="O que o agente NÃO deve fazer ou restrições éticas/técnicas." />
            </label>
            <textarea
              placeholder="Ex: Não substituir aconselhamento médico, manter privacidade de dados..."
              className="w-full px-4 py-3.5 rounded-xl border border-slate-200 bg-white text-slate-900 focus:ring-2 focus:ring-blue-400 focus:border-transparent outline-none h-24 resize-y transition-all font-medium placeholder:text-slate-300"
              value={formData.limitacoes}
              onChange={e => setFormData({ ...formData, limitacoes: e.target.value })}
            />
          </div>

          <div className="pt-2">
            <button
              type="submit"
              disabled={isLoading || !formData.tema}
              className="group w-full bg-[#93C5FD] hover:bg-blue-400 disabled:bg-slate-200 text-white font-black py-4 rounded-xl transition-all flex flex-col items-center justify-center shadow-lg shadow-blue-50 active:scale-[0.98]"
            >
              <div className="flex items-center gap-2 text-sm uppercase tracking-[0.1em]">
                {isLoading ? <Loader2 className="animate-spin" size={18} /> : <Send size={18} />}
                {isLoading ? 'Configurando Agente...' : 'Gerar Infraestrutura do Agente'}
              </div>
              <span className="text-[9px] uppercase tracking-widest mt-1 opacity-90 font-bold text-center">
                Cria o prompt de ativação com base no framework de contexto inteligente
              </span>
            </button>
            <p className="text-center text-[10px] font-black text-blue-700 uppercase tracking-widest mt-6">
              Você não está criando um prompt. Você está ativando um agente.
            </p>
          </div>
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
                  <span className="truncate uppercase tracking-tight">Prompt do Sistema</span>
                </div>
                <p className="text-xs text-slate-500 mt-1 font-medium">
                  Instruções principais que definem o comportamento e personalidade do agente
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
                placeholder="O prompt gerado aparecerá aqui..."
                style={{ 
                  fontFamily: 'Monaco, Menlo, "JetBrains Mono", monospace',
                  height: '100%',
                  maxHeight: '100%' 
                }}
                value={output}
                onChange={(e) => setOutput(e.target.value)}
              />
            ) : (
              <div className="flex-1 overflow-y-auto px-8 py-6 bg-white scrollbar-thin scrollbar-thumb-slate-200 h-full max-h-full">
                {output ? (
                  <div className="whitespace-pre-wrap font-sans text-slate-700 leading-relaxed selection:bg-blue-100">
                    {output.split('\n').map((line, i) => {
                      if (line.startsWith('# ')) {
                        return <h1 key={i} className="text-xl font-black text-slate-900 mb-4 mt-6 border-b-2 border-slate-100 pb-2 uppercase tracking-tight">{line.replace('# ', '')}</h1>;
                      }
                      if (line.startsWith('## ')) {
                        return <h2 key={i} className="text-lg font-bold text-blue-700 mb-3 mt-5">{line.replace('## ', '')}</h2>;
                      }
                      if (line.startsWith('--------------------------------')) {
                        return <hr key={i} className="my-6 border-slate-100" />;
                      }
                      if (line.startsWith('👉')) {
                        return <div key={i} className="bg-blue-50 border border-blue-100 p-4 rounded-xl my-4 font-bold text-blue-800 shadow-sm">{line}</div>;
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
                      <Send size={24} className="opacity-30" />
                    </div>
                    <p className="max-w-xs text-sm italic">O prompt gerado aparecerá aqui após você preencher o contexto à esquerda.</p>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Actions Footer */}
          <div className="p-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between gap-4 flex-shrink-0">
            <div className="hidden sm:block flex-1">
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">
                Framework: Contexto Inteligente / SGPINT-PRO
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
