
import React, { useState, useMemo } from 'react';
import { MetaPrompt } from '../types';
import { 
  History, 
  Search, 
  Star, 
  Play, 
  Trash2, 
  Calendar, 
  User, 
  CheckCircle2, 
  X,
  AlertTriangle
} from 'lucide-react';

interface TabHistoryProps {
  history: MetaPrompt[];
  onActivate: (prompt: MetaPrompt) => void;
  onToggleFavorite: (id: string) => void;
  onDelete: (id: string) => void;
}

interface DeleteModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
}

const DeleteModal: React.FC<DeleteModalProps> = ({ isOpen, onClose, onConfirm, title }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl w-full max-w-md p-6 shadow-2xl border border-slate-200 animate-in zoom-in-95 duration-200">
        <div className="flex items-center gap-3 text-red-600 mb-4">
          <div className="p-2 bg-red-50 rounded-lg">
            <AlertTriangle size={24} />
          </div>
          <h3 className="text-xl font-bold">Excluir Meta Prompt?</h3>
        </div>
        
        <p className="text-slate-600 mb-8 leading-relaxed">
          Esta ação removerá permanentemente <span className="font-bold text-slate-900">"{title}"</span> do seu histórico. Esta ação não pode ser desfeita.
        </p>

        <div className="flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 px-4 py-3 rounded-xl border border-slate-200 text-slate-600 font-bold hover:bg-slate-50 transition-colors"
          >
            ❌ Cancelar
          </button>
          <button
            onClick={onConfirm}
            className="flex-1 px-4 py-3 rounded-xl bg-green-600 text-white font-bold hover:bg-green-700 shadow-lg shadow-green-100 transition-colors"
          >
            ✅ Confirmar exclusão
          </button>
        </div>
      </div>
    </div>
  );
};

export const TabHistory: React.FC<TabHistoryProps> = ({ 
  history, 
  onActivate, 
  onToggleFavorite, 
  onDelete 
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [deleteCandidate, setDeleteCandidate] = useState<MetaPrompt | null>(null);

  const filteredHistory = useMemo(() => {
    return history
      .filter(item => 
        item.cemor.tema.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.cemor.persona.toLowerCase().includes(searchTerm.toLowerCase())
      )
      .sort((a, b) => {
        if (a.isFavorite && !b.isFavorite) return -1;
        if (!a.isFavorite && b.isFavorite) return 1;
        return b.timestamp - a.timestamp;
      });
  }, [history, searchTerm]);

  const formatDate = (ts: number) => {
    return new Intl.DateTimeFormat('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).format(new Date(ts));
  };

  return (
    <div className="max-w-5xl mx-auto py-8 px-4">
      <header className="mb-10 text-center">
        <div className="inline-flex p-3 bg-blue-50 text-blue-600 rounded-2xl mb-4">
          <History size={32} />
        </div>
        <h2 className="text-3xl font-black text-slate-900 uppercase tracking-tight">Histórico de Meta Prompts</h2>
        <p className="text-slate-500 font-medium max-w-lg mx-auto mt-2">
          Gerencie, reutilize e evolua seus Meta Prompts criados neste aplicativo. Cada item representa uma infraestrutura completa de agente.
        </p>
      </header>

      <div className="mb-8 flex flex-col md:flex-row gap-4 items-center">
        <div className="relative flex-grow w-full">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
          <input
            type="text"
            placeholder="Buscar por nome de agente ou persona..."
            className="w-full pl-12 pr-4 py-4 rounded-2xl border border-slate-200 bg-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none shadow-sm transition-all"
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="bg-white px-6 py-4 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4 whitespace-nowrap">
          <span className="text-xs font-black text-slate-400 uppercase tracking-widest">Total</span>
          <span className="text-2xl font-black text-blue-600">{history.length}</span>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {filteredHistory.length > 0 ? (
          filteredHistory.map(item => (
            <div 
              key={item.id}
              className={`group bg-white rounded-2xl border p-5 flex flex-col md:flex-row md:items-center gap-6 transition-all hover:shadow-xl hover:shadow-slate-100 ${
                item.isFavorite ? 'border-amber-200 shadow-sm shadow-amber-50' : 'border-slate-200'
              }`}
            >
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 shadow-inner ${
                item.isFavorite ? 'bg-amber-50 text-amber-500' : 'bg-slate-50 text-slate-400'
              }`}>
                <svg viewBox="0 0 300 300" className="w-8 h-8 fill-none stroke-current" strokeWidth="24" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M75 130V240L115 170L150 215L185 130L225 240V130" />
                </svg>
              </div>

              <div className="flex-grow">
                <div className="flex items-center gap-2 mb-1">
                  <h4 className="text-lg font-black text-slate-900 uppercase tracking-tight truncate max-w-xs md:max-w-md">
                    {item.cemor.tema}
                  </h4>
                  {item.isFavorite && <Star size={16} fill="currentColor" className="text-amber-500" />}
                </div>
                
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                  <span className="flex items-center gap-1.5 text-xs font-bold text-slate-500">
                    <User size={14} className="opacity-60" />
                    {item.cemor.persona || 'Persona não definida'}
                  </span>
                  <span className="flex items-center gap-1.5 text-xs font-bold text-slate-400">
                    <Calendar size={14} className="opacity-60" />
                    {formatDate(item.timestamp)}
                  </span>
                </div>

                <div className="flex gap-2 mt-3 items-center">
                  <span className={`px-2 py-0.5 rounded-md text-[10px] font-black uppercase tracking-wider border flex items-center gap-1 ${item.cemorOutput ? 'bg-blue-50 border-blue-200 text-blue-700' : 'bg-slate-50 border-slate-100 text-slate-300'}`}>
                    [C] Contexto
                  </span>
                  <span className={`px-2 py-0.5 rounded-md text-[10px] font-black uppercase tracking-wider border flex items-center gap-1 ${item.offerOutput ? 'bg-emerald-50 border-emerald-200 text-emerald-700' : 'bg-slate-50 border-slate-100 text-slate-300'}`}>
                    [O] Oferta
                  </span>
                  <span className={`px-2 py-0.5 rounded-md text-[10px] font-black uppercase tracking-wider border flex items-center gap-1 ${item.editorialOutput ? 'bg-indigo-50 border-indigo-200 text-indigo-700' : 'bg-slate-50 border-slate-100 text-slate-300'}`}>
                    [E] Editorial
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0 border-t md:border-t-0 md:border-l border-slate-100 pt-4 md:pt-0 md:pl-6">
                <button
                  onClick={() => onToggleFavorite(item.id)}
                  className={`p-3 rounded-xl transition-all border ${
                    item.isFavorite 
                      ? 'bg-amber-50 border-amber-200 text-amber-500' 
                      : 'bg-white border-slate-200 text-slate-400 hover:border-amber-200 hover:text-amber-500'
                  }`}
                  title="Favoritar"
                >
                  <Star size={20} fill={item.isFavorite ? "currentColor" : "none"} />
                </button>
                
                <button
                  onClick={() => onActivate(item)}
                  className="flex items-center gap-2 px-6 py-3 rounded-xl bg-[#4D55FF] text-white font-black text-xs uppercase tracking-widest hover:bg-blue-700 shadow-lg shadow-blue-100 transition-all active:scale-95"
                  title="Ativar Infraestrutura"
                >
                  <Play size={18} fill="currentColor" />
                  Ativar
                </button>

                <button
                  onClick={() => setDeleteCandidate(item)}
                  className="p-3 rounded-xl border border-slate-200 text-slate-300 hover:border-red-200 hover:text-red-500 hover:bg-red-50 transition-all"
                  title="Excluir"
                >
                  <Trash2 size={20} />
                </button>
              </div>
            </div>
          ))
        ) : (
          <div className="bg-white border-2 border-dashed border-slate-200 rounded-3xl p-16 text-center flex flex-col items-center">
            <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mb-6 text-slate-200">
              <History size={40} />
            </div>
            <h4 className="text-slate-600 font-bold mb-2">Histórico vazio</h4>
            <p className="max-w-xs text-sm text-slate-400 italic">
              {searchTerm 
                ? 'Nenhum Meta Prompt encontrado para sua busca.' 
                : 'Você ainda não criou nenhum Meta Prompt. Gere sua primeira infraestrutura nas abas acima.'}
            </p>
          </div>
        )}
      </div>

      <DeleteModal 
        isOpen={!!deleteCandidate}
        title={deleteCandidate?.cemor.tema || ''}
        onClose={() => setDeleteCandidate(null)}
        onConfirm={() => {
          if (deleteCandidate) {
            onDelete(deleteCandidate.id);
            setDeleteCandidate(null);
          }
        }}
      />
    </div>
  );
};
