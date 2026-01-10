
import React, { useState } from 'react';
import { Mail, Lock, ArrowRight, UserPlus, KeyRound, ArrowLeft, Loader2, CheckCircle2, Phone, Calendar } from 'lucide-react';
import { supabase } from '../lib/supabase';

interface LoginProps {
  onLogin: () => void;
}

type AuthView = 'login' | 'register' | 'recovery';

export const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [view, setView] = useState<AuthView>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [birthDate, setBirthDate] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);

  const translateError = (errorMsg: string): string => {
    const msg = errorMsg.toLowerCase();
    if (msg.includes('user already registered')) return 'Este e-mail já está cadastrado no sistema.';
    if (msg.includes('invalid login credentials')) return 'E-mail ou senha incorretos. Tente novamente.';
    if (msg.includes('password should be at least 6 characters')) return 'A senha deve conter no mínimo 6 caracteres.';
    if (msg.includes('email not confirmed')) return 'Por favor, confirme seu e-mail antes de acessar.';
    if (msg.includes('rate limit')) return 'Muitas tentativas. Tente novamente em alguns minutos.';
    return errorMsg;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setMessage(null);

    try {
      if (view === 'login') {
        const { error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });
        if (error) throw error;
        onLogin();
      } else if (view === 'register') {
        const { data, error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: { 
              full_name: name,
              phone: phone,
              birth_date: birthDate
            },
          },
        });
        if (error) throw error;

        if (data.session) {
          onLogin();
        } else {
          setMessage({ type: 'success', text: 'Conta criada com sucesso! Agora você já pode entrar.' });
          setView('login');
        }
      } else if (view === 'recovery') {
        const { error } = await supabase.auth.resetPasswordForEmail(email);
        if (error) throw error;
        setMessage({ type: 'success', text: 'E-mail de recuperação enviado!' });
      }
    } catch (error: any) {
      setMessage({ type: 'error', text: translateError(error.message || 'Ocorreu um erro inesperado.') });
    } finally {
      setIsLoading(false);
    }
  };

  const renderLogo = () => (
    <div className="flex flex-col items-center mb-8">
      <div className="relative w-20 h-20 mb-4 flex items-center justify-center">
        <svg viewBox="0 0 300 300" className="w-full h-full text-[#4D55FF] fill-none stroke-current" strokeWidth="20" strokeLinecap="round" strokeLinejoin="round">
          <path d="M160 35H60C46.1929 35 35 46.1929 35 60V240C35 253.807 46.1929 265 60 265H240C253.807 265 265 253.807 265 240V145" />
          <path d="M75 130V240L115 170L150 215L185 130L225 240V130" strokeWidth="22" />
          <path d="M235 40L245 75L280 85L245 95L235 130L225 95L190 85L225 75L235 40Z" fill="#4D55FF" stroke="none" />
        </svg>
      </div>
      <h1 className="text-3xl font-black text-slate-900 leading-none tracking-tight text-center">META AGENTE STUDIO</h1>
      <p className="text-[10px] text-slate-500 font-bold tracking-[0.2em] uppercase mt-2">Criação & Educação Inteligente</p>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <div className="w-full max-w-[480px] bg-white rounded-[2.5rem] shadow-2xl shadow-slate-200 border border-slate-100 p-8 md:p-12 transition-all">
        
        {renderLogo()}

        {message && (
          <div className={`mb-6 p-4 rounded-xl flex items-center gap-3 animate-in fade-in slide-in-from-top-2 duration-300 ${
            message.type === 'success' ? 'bg-green-50 text-green-700 border border-green-100' : 'bg-red-50 text-red-700 border border-red-100'
          }`}>
            {message.type === 'success' ? <CheckCircle2 size={18} className="shrink-0" /> : <div className="w-2 h-2 bg-red-500 rounded-full shrink-0" />}
            <span className="text-sm font-bold">{message.text}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {view === 'register' && (
            <>
              <div className="space-y-1">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Nome Completo</label>
                <div className="relative">
                  <input
                    type="text"
                    required
                    placeholder="Ex: Pedro Silva"
                    className="w-full pl-11 pr-4 py-3.5 rounded-2xl bg-slate-50 border border-transparent focus:bg-white focus:border-[#4D55FF] focus:ring-4 focus:ring-blue-100 outline-none transition-all font-medium text-slate-900 placeholder:text-slate-300"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                  <UserPlus className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Telefone (DDD)</label>
                  <div className="relative">
                    <input
                      type="tel"
                      required
                      placeholder="(00) 00000-0000"
                      className="w-full pl-11 pr-4 py-3.5 rounded-2xl bg-slate-50 border border-transparent focus:bg-white focus:border-[#4D55FF] focus:ring-4 focus:ring-blue-100 outline-none transition-all font-medium text-slate-900 placeholder:text-slate-300"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                    />
                    <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
                  </div>
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Nascimento</label>
                  <div className="relative">
                    <input
                      type="date"
                      required
                      className="w-full pl-11 pr-4 py-3.5 rounded-2xl bg-slate-50 border border-transparent focus:bg-white focus:border-[#4D55FF] focus:ring-4 focus:ring-blue-100 outline-none transition-all font-medium text-slate-900 text-sm"
                      value={birthDate}
                      onChange={(e) => setBirthDate(e.target.value)}
                    />
                    <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
                  </div>
                </div>
              </div>
            </>
          )}

          <div className="space-y-1">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">E-mail Corporativo</label>
            <div className="relative">
              <input
                type="email"
                required
                placeholder="nome@exemplo.com"
                className="w-full pl-11 pr-4 py-3.5 rounded-2xl bg-slate-50 border border-transparent focus:bg-white focus:border-[#4D55FF] focus:ring-4 focus:ring-blue-100 outline-none transition-all font-medium text-slate-900 placeholder:text-slate-300"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
            </div>
          </div>

          {view !== 'recovery' && (
            <div className="space-y-1">
              <div className="flex justify-between items-center px-1">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Senha</label>
                {view === 'login' && (
                  <button 
                    type="button"
                    onClick={() => setView('recovery')}
                    className="text-[10px] font-bold text-[#4D55FF] hover:underline"
                  >
                    Esqueceu a senha?
                  </button>
                )}
              </div>
              <div className="relative">
                <input
                  type="password"
                  required
                  placeholder="••••••••"
                  className="w-full pl-11 pr-4 py-3.5 rounded-2xl bg-slate-50 border border-transparent focus:bg-white focus:border-[#4D55FF] focus:ring-4 focus:ring-blue-100 outline-none transition-all font-medium text-slate-900 placeholder:text-slate-300"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
              </div>
            </div>
          )}

          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-[#4D55FF] hover:bg-blue-700 disabled:bg-blue-300 text-white font-black py-4 rounded-2xl transition-all flex items-center justify-center gap-3 shadow-xl shadow-blue-100 uppercase tracking-widest text-xs mt-2 active:scale-95"
          >
            {isLoading ? <Loader2 className="animate-spin" size={20} /> : (
              <>
                {view === 'login' && 'Entrar no Studio'}
                {view === 'register' && 'Criar minha conta'}
                {view === 'recovery' && 'Enviar link de recuperação'}
                <ArrowRight size={18} />
              </>
            )}
          </button>
        </form>

        <div className="mt-8 pt-8 border-t border-slate-100 flex flex-col items-center gap-4">
          {view === 'login' ? (
            <p className="text-sm text-slate-500 font-medium">
              Não tem uma conta?{' '}
              <button 
                onClick={() => setView('register')}
                className="text-[#4D55FF] font-black hover:underline"
              >
                Cadastre-se grátis
              </button>
            </p>
          ) : (
            <button 
              onClick={() => setView('login')}
              className="flex items-center gap-2 text-sm text-slate-500 font-black hover:text-[#4D55FF] transition-colors"
            >
              <ArrowLeft size={16} />
              Voltar para o Login
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
