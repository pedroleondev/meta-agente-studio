import React, { useState, useEffect } from 'react';
import { TabCemor } from './components/TabCemor';
import { TabOferta } from './components/TabOferta';
import { TabEditorial } from './components/TabEditorial';
import { TabHistory } from './components/TabHistory';
import { TabAdmin } from './components/TabAdmin';
import { Login } from './components/Login';
import { LayoutGrid, Megaphone, ListMusic, History, LogOut, User, Lock } from 'lucide-react';
import { CemorFormData, OfferFormData, EditorialFormData, TabId, MetaPrompt } from './types';
import { supabase } from './lib/supabase';

const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [user, setUser] = useState<any>(null);
  const [activeTab, setActiveTab] = useState<TabId>('cemor');
  const [history, setHistory] = useState<MetaPrompt[]>([]);
  const [currentPromptId, setCurrentPromptId] = useState<string | null>(null);
  const [isSyncing, setIsSyncing] = useState(false);

  // Form states
  const [cemorData, setCemorData] = useState<CemorFormData>({
    tema: '',
    persona: '',
    objetivo: 'economizar tempo',
    entradas: [],
    revisao: 'semanal',
    limitacoes: ''
  });

  const [offerData, setOfferData] = useState<OfferFormData>({
    nome: '',
    persona: '',
    dor: '',
    promessa: '',
    prazo: '7',
    formato: 'pagamento único',
    entregaveis: []
  });

  const [editorialData, setEditorialData] = useState<EditorialFormData>({
    keywords: '',
    persona: '',
    plataformas: [],
    tom: 'educativo'
  });

  // Outputs for the currently active editing session
  const [cemorOutput, setCemorOutput] = useState('');
  const [offerOutput, setOfferOutput] = useState('');
  const [editorialOutput, setEditorialOutput] = useState('');

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session) {
        setIsAuthenticated(true);
        setUser(session.user);
        fetchHistory(session.user.id);
      }
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session) {
        setIsAuthenticated(true);
        setUser(session.user);
        fetchHistory(session.user.id);
      } else {
        setIsAuthenticated(false);
        setUser(null);
        setHistory([]);
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  const fetchHistory = async (userId: string) => {
    setIsSyncing(true);
    const { data, error } = await supabase
      .from('meta_prompts')
      .select('*')
      .eq('user_id', userId)
      .order('timestamp', { ascending: false });

    if (!error && data) {
      setHistory(data.map(item => ({
        id: item.id,
        timestamp: item.timestamp,
        isFavorite: item.is_favorite,
        cemor: item.cemor,
        offer: item.offer,
        editorial: item.editorial,
        cemorOutput: item.cemor_output,
        offerOutput: item.offer_output,
        editorialOutput: item.editorial_output
      })));
    }
    setIsSyncing(false);
  };

  const handleLogin = () => {};

  const handleLogout = async () => {
    await supabase.auth.signOut();
  };

  const updatePromptOutput = async (tab: 'cemor' | 'offer' | 'editorial', text: string) => {
    if (!currentPromptId || !user) return;

    const column = tab === 'cemor' ? 'cemor_output' : tab === 'offer' ? 'offer_output' : 'editorial_output';
    
    const { error } = await supabase
      .from('meta_prompts')
      .update({ [column]: text })
      .eq('id', currentPromptId);

    if (!error) {
      setHistory(prev => prev.map(item => 
        item.id === currentPromptId 
          ? { 
              ...item, 
              cemorOutput: tab === 'cemor' ? text : item.cemorOutput,
              offerOutput: tab === 'offer' ? text : item.offerOutput,
              editorialOutput: tab === 'editorial' ? text : item.editorialOutput
            } 
          : item
      ));
    }
  };

  const handleCemorGenerated = async (data: CemorFormData, outputText: string) => {
    if (!user) return;

    const updatedOffer: OfferFormData = {
      ...offerData,
      nome: data.tema,
      persona: data.persona,
      dor: offerData.dor || `Falta de ${data.objetivo}`, 
      promessa: offerData.promessa || `Conquistar ${data.objetivo} através de ${data.tema}`
    };
    const updatedEditorial: EditorialFormData = {
      ...editorialData,
      keywords: data.tema,
      persona: data.persona
    };

    setOfferData(updatedOffer);
    setEditorialData(updatedEditorial);
    setCemorOutput(outputText);
    setOfferOutput('');
    setEditorialOutput('');

    const newEntryId = crypto.randomUUID();
    const timestamp = Date.now();
    setCurrentPromptId(newEntryId);
    
    const { error } = await supabase.from('meta_prompts').insert({
      id: newEntryId,
      user_id: user.id,
      timestamp: timestamp,
      is_favorite: false,
      cemor: data,
      offer: updatedOffer,
      editorial: updatedEditorial,
      cemor_output: outputText
    });

    if (!error) {
      const newPrompt: MetaPrompt = {
        id: newEntryId,
        timestamp,
        isFavorite: false,
        cemor: data,
        offer: updatedOffer,
        editorial: updatedEditorial,
        cemorOutput: outputText
      };
      setHistory(prev => [newPrompt, ...prev]);
    }
  };

  const handleActivatePrompt = (prompt: MetaPrompt) => {
    setCemorData(prompt.cemor);
    setOfferData(prompt.offer);
    setEditorialData(prompt.editorial);
    setCemorOutput(prompt.cemorOutput || '');
    setOfferOutput(prompt.offerOutput || '');
    setEditorialOutput(prompt.editorialOutput || '');
    setCurrentPromptId(prompt.id);
    setActiveTab('cemor');
  };

  const handleToggleFavorite = async (id: string) => {
    const item = history.find(h => h.id === id);
    if (!item) return;

    const newFavoriteStatus = !item.isFavorite;
    const { error } = await supabase.from('meta_prompts').update({ is_favorite: newFavoriteStatus }).eq('id', id);

    if (!error) {
      setHistory(prev => prev.map(item => item.id === id ? { ...item, isFavorite: newFavoriteStatus } : item));
    }
  };

  const handleDeletePrompt = async (id: string) => {
    const { error } = await supabase.from('meta_prompts').delete().eq('id', id);
    if (!error) {
      setHistory(prev => prev.filter(item => item.id !== id));
      if (currentPromptId === id) setCurrentPromptId(null);
    }
  };

  if (!isAuthenticated) return <Login onLogin={handleLogin} />;

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative w-12 h-12 flex items-center justify-center">
              <svg viewBox="0 0 300 300" className="w-full h-full text-[#4D55FF] fill-none stroke-current" strokeWidth="20" strokeLinecap="round" strokeLinejoin="round">
                <path d="M160 35H60C46.1929 35 35 46.1929 35 60V240C35 253.807 46.1929 265 60 265H240C253.807 265 265 253.807 265 240V145" />
                <path d="M75 130V240L115 170L150 215L185 130L225 240V130" strokeWidth="22" />
                <path d="M235 40L245 75L280 85L245 95L235 130L225 95L190 85L225 75L235 40Z" fill="#4D55FF" stroke="none" />
              </svg>
            </div>
            <div className="hidden sm:block">
              <h1 className="text-2xl font-black text-slate-900 leading-none tracking-tight">META AGENTE STUDIO</h1>
              <p className="text-[10px] text-slate-500 font-bold tracking-[0.2em] uppercase mt-1">Criação & Educação Inteligente</p>
            </div>
          </div>

          <nav className="flex gap-1 bg-slate-100 p-1.5 rounded-2xl">
            <button onClick={() => setActiveTab('cemor')} className={`flex items-center gap-2 px-3 md:px-4 py-2 rounded-xl text-xs font-bold transition-all uppercase tracking-wider ${activeTab === 'cemor' ? 'bg-white text-blue-600 shadow-sm ring-1 ring-slate-200' : 'text-slate-500 hover:text-slate-800'}`}>
              <LayoutGrid size={16} /> <span className="hidden lg:inline">1. Contexto</span>
            </button>
            <button onClick={() => setActiveTab('oferta')} className={`flex items-center gap-2 px-3 md:px-4 py-2 rounded-xl text-xs font-bold transition-all uppercase tracking-wider ${activeTab === 'oferta' ? 'bg-white text-blue-600 shadow-sm ring-1 ring-slate-200' : 'text-slate-500 hover:text-slate-800'}`}>
              <Megaphone size={16} /> <span className="hidden lg:inline">2. Oferta</span>
            </button>
            <button onClick={() => setActiveTab('editorial')} className={`flex items-center gap-2 px-3 md:px-4 py-2 rounded-xl text-xs font-bold transition-all uppercase tracking-wider ${activeTab === 'editorial' ? 'bg-white text-blue-600 shadow-sm ring-1 ring-slate-200' : 'text-slate-500 hover:text-slate-800'}`}>
              <ListMusic size={16} /> <span className="hidden lg:inline">3. Editorial</span>
            </button>
            <div className="w-[1px] bg-slate-200 mx-1 self-stretch my-2" />
            <button onClick={() => setActiveTab('historico')} className={`flex items-center gap-2 px-3 md:px-4 py-2 rounded-xl text-xs font-bold transition-all uppercase tracking-wider ${activeTab === 'historico' ? 'bg-white text-[#4D55FF] shadow-sm ring-1 ring-slate-200' : 'text-slate-500 hover:text-slate-800'}`}>
              <History size={16} /> <span className="hidden lg:inline">4. Histórico</span>
            </button>
            <button onClick={() => setActiveTab('admin')} className={`flex items-center gap-2 px-3 md:px-4 py-2 rounded-xl text-xs font-bold transition-all uppercase tracking-wider ${activeTab === 'admin' ? 'bg-white text-purple-600 shadow-sm ring-1 ring-slate-200' : 'text-slate-500 hover:text-slate-800'}`}>
              <Lock size={16} /> <span className="hidden lg:inline">Admin</span>
            </button>
          </nav>

          <div className="flex items-center gap-4">
             <div className="hidden md:flex flex-col items-end">
                <span className="text-xs font-bold text-slate-900 leading-none">{user?.user_metadata?.full_name || user?.email}</span>
                <span className="text-[9px] font-black text-[#4D55FF] uppercase tracking-widest mt-0.5">Membro Ativo</span>
             </div>
             <button onClick={handleLogout} className="p-3 text-slate-400 hover:text-red-500 transition-colors bg-slate-50 rounded-xl" title="Sair">
                <LogOut size={20} />
              </button>
          </div>
        </div>
      </header>

      <main className="flex-grow">
        {activeTab === 'cemor' && (
          <TabCemor 
            data={cemorData} 
            setData={setCemorData} 
            initialOutput={cemorOutput}
            onGenerated={handleCemorGenerated} 
          />
        )}
        {activeTab === 'oferta' && (
          <TabOferta 
            data={offerData} 
            setData={setOfferData} 
            initialOutput={offerOutput}
            onOutputGenerated={(text) => updatePromptOutput('offer', text)}
          />
        )}
        {activeTab === 'editorial' && (
          <TabEditorial 
            data={editorialData} 
            setData={setEditorialData} 
            initialOutput={editorialOutput}
            onOutputGenerated={(text) => updatePromptOutput('editorial', text)}
          />
        )}
        {activeTab === 'historico' && (
          <TabHistory 
            history={history} 
            onActivate={handleActivatePrompt}
            onToggleFavorite={handleToggleFavorite}
            onDelete={handleDeletePrompt}
          />
        )}
        {activeTab === 'admin' && (
          <TabAdmin />
        )}
      </main>

      <footer className="bg-white border-t border-slate-200 py-8">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-[11px] text-slate-400 font-bold uppercase tracking-widest">
            &copy; {new Date().getFullYear()} Meta Agente Studio. Baseado na metodologia de Contexto, OMI & Also Ask Loops.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;