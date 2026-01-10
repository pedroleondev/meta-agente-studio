
import { supabase } from "../lib/supabase";

export interface SystemConfig {
  key: string;
  value: string;
  description?: string;
  updated_at: string;
}

/**
 * Serviço para gerenciar configurações dinâmicas do sistema armazenadas no Supabase.
 */
export const configService = {
  /**
   * Busca todas as configurações do sistema.
   */
  async getAllConfigs(): Promise<SystemConfig[]> {
    const { data, error } = await supabase
      .from("system_configs")
      .select("*");

    if (error) {
      console.error("Erro ao buscar configurações:", error);
      return [];
    }

    return data || [];
  },

  /**
   * Busca uma configuração específica pela chave.
   * @param key A chave da configuração.
   */
  async getConfig(key: string): Promise<string | null> {
    const { data, error } = await supabase
      .from("system_configs")
      .select("value")
      .eq("key", key)
      .single();

    if (error) {
      console.error(`Erro ao buscar configuração [${key}]:`, error);
      return null;
    }

    return data?.value || null;
  },

  /**
   * Atualiza uma configuração no sistema.
   * @param key A chave da configuração.
   * @param value O novo valor.
   */
  async updateConfig(key: string, value: string): Promise<boolean> {
    const { error } = await supabase
      .from("system_configs")
      .update({ value, updated_at: new Date().toISOString() })
      .eq("key", key);

    if (error) {
      console.error(`Erro ao atualizar configuração [${key}]:`, error);
      return false;
    }

    return true;
  }
};
