import React, { useState, useEffect } from 'react';
import { Save, RefreshCw, Key, FileText, AlertTriangle, Eye, EyeOff } from 'lucide-react';
import { configService, SystemConfig } from '../services/configService';

export const TabAdmin: React.FC = () => {
  const [configs, setConfigs] = useState<SystemConfig[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [visibleKeys, setVisibleKeys] = useState<Record<string, boolean>>({});

  const fetchConfigs = async () => {
    setLoading(true);
    try {
      const data = await configService.getAllConfigs();
      // Ordena: regras visuais primeiro, depois prompts
      const sorted = data.sort((a, b) => {
        if (a.key === 'visual_hierarchy_rules') return -1;
        if (b.key === 'visual_hierarchy_rules') return 1;
        return a.key.localeCompare(b.key);
      });
      setConfigs(sorted);
    } catch (err) {
      setError('Falha ao carregar configurações.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchConfigs();
  }, []);

  const handleSave = async (key: string, value: string) => {
    setSaving(key);
    try {
      const success = await configService.updateConfig(key, value);
      if (success) {
        // Atualiza estado local
        setConfigs(prev => prev.map(c => c.key === key ? { ...c, value } : c));
        alert('Configuração salva com sucesso!');
      } else {
        alert('Erro ao salvar.');
      }
    } catch (err) {
      alert('Erro ao salvar.');
    } finally {
      setSaving(null);
    }
  };

  const toggleVisibility = (key: string) => {
    setVisibleKeys(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const isSensitive = (key: string) => {
    const lower = key.toLowerCase();
    return lower.includes('key') || lower.includes('token') || lower.includes('secret');
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64 text-slate-400">
        <RefreshCw className="animate-spin mr-2" /> Carregando configurações...
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-2xl font-black text-slate-800 flex items-center gap-2">
            <Key className="text-[#4D55FF]" /> PAINEL ADMINISTRATIVO
          </h2>
          <p className="text-slate-500 text-sm mt-1">Gerencie a inteligência e as configurações do sistema.</p>
        </div>
        <button 
          onClick={fetchConfigs}
          className="p-2 text-slate-400 hover:text-[#4D55FF] transition-colors"
          title="Recarregar"
        >
          <RefreshCw size={20} />
        </button>
      </div>

      {error && (
        <div className="bg-red-50 text-red-600 p-4 rounded-xl flex items-center gap-2">
          <AlertTriangle size={20} /> {error}
        </div>
      )}

      <div className="grid gap-6">
        {configs.map((config) => {
          const sensitive = isSensitive(config.key);
          const visible = visibleKeys[config.key];

          return (
            <div key={config.key} className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow">
              <div className="bg-slate-50 px-6 py-4 border-b border-slate-100 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-lg ${config.key.includes('prompt') ? 'bg-blue-100 text-blue-600' : 'bg-purple-100 text-purple-600'}`}>
                    {sensitive ? <Key size={18} /> : <FileText size={18} />}
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-700 text-sm uppercase tracking-wider">{config.key.replace(/_/g, ' ')}</h3>
                    <p className="text-xs text-slate-400">{config.description || 'Configuração do sistema'}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {sensitive && (
                    <button
                      onClick={() => toggleVisibility(config.key)}
                      className="p-2 text-slate-400 hover:text-slate-600 transition-colors"
                      title={visible ? "Ocultar" : "Mostrar"}
                    >
                      {visible ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  )}
                  <button
                    onClick={() => handleSave(config.key, config.value)}
                    disabled={saving === config.key}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                      saving === config.key 
                        ? 'bg-slate-100 text-slate-400 cursor-wait' 
                        : 'bg-[#4D55FF] text-white hover:bg-blue-700 shadow-sm hover:shadow-blue-200'
                    }`}
                  >
                    {saving === config.key ? <RefreshCw className="animate-spin" size={14} /> : <Save size={14} />}
                    SALVAR
                  </button>
                </div>
              </div>
              
              <div className="p-0">
                {sensitive && !visible ? (
                  <div className="w-full h-16 p-6 font-mono text-xs text-slate-400 bg-slate-50 flex items-center select-none">
                    ••••••••••••••••••••••••••••••••••••••••••••••••••••
                  </div>
                ) : (
                  <textarea
                    value={config.value}
                    onChange={(e) => setConfigs(prev => prev.map(c => c.key === config.key ? { ...c, value: e.target.value } : c))}
                    className="w-full h-64 p-6 font-mono text-xs text-slate-600 resize-y focus:outline-none focus:bg-slate-50 transition-colors leading-relaxed"
                    spellCheck={false}
                  />
                )}
              </div>
              <div className="bg-slate-50 px-6 py-2 border-t border-slate-100 text-[10px] text-slate-400 flex justify-between">
                <span>Última atualização: {new Date(config.updated_at).toLocaleString()}</span>
                <span>{config.value.length} caracteres</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};