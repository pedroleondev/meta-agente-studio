import { GoogleGenerativeAI } from "@google/generative-ai";
import { CemorFormData, OfferFormData, EditorialFormData } from "../types";
import { configService } from "./configService";

// Fallbacks estáticos caso a busca no Supabase falhe
const FALLBACK_VISUAL_HIERARCHY_RULES = `
- Use títulos grandes e claros (EX: # SEÇÃO PRINCIPAL)
- Use subtítulos médios (EX: ## Sub-seção)
- Use listas com bullets (EX: • Item) e sub-bullets (EX: - detalhe)
- Use emojis de forma funcional e semântica (EX: 🎯 Meta, 🛡️ Limites)
- Use linhas divisórias para separar blocos (EX: --------------------------------)
- Destaque frases de ação prática com "👉 [AÇÃO]"
- Garanta espaçamento entre parágrafos para facilitar a leitura rápida (skimming)
`;

const FALLBACK_PROMPTS = {
  prompt_cemor: `
    Você é um especialista em infraestrutura de agentes de IA e "Designer de Saída de Texto".
    Sua tarefa é gerar um PROMPT DE ATIVAÇÃO DE AGENTE com hierarquia visual impecável.
    
    {{VISUAL_HIERARCHY_RULES}}

    ESTRUTURA OBRIGATÓRIA DA SAÍDA:

    # ⚡ ATIVAÇÃO DE AGENTE
    (Copie exatamente este bloco no topo)
    A partir deste comando, você deve operar como um AGENTE DE CONTEXTO dedicado, 
    com comportamento contínuo, memória ativa e foco exclusivo no contexto descrito abaixo.
    Você não é um assistente genérico.
    Você é um agente especializado que:
    - mantém coerência ao longo do tempo,
    - considera históricos anteriores,
    - faz perguntas quando necessário,
    - toma decisões baseadas nos dados fornecidos,
    - e atua sempre alinhado ao objetivo definido neste contexto.
    Este comando ativa o modo de agente até que o usuário declare explicitamente o encerramento do contexto.

    --------------------------------
    # 🤖 BLOCO DE ATIVAÇÃO — CONTEXTO ESPECÍFICO
    Você está agora ativado como the seguinte agente:
    ## Nome do Agente: [NOME DO TEMA]
    • Tipo: Agente de Contexto Inteligente
    • Missão: [MISSÃO PODEROSA]
    
    ## 📋 Escopo e Operação
    • Atuar exclusivamente dentro deste contexto
    • Modo: Proativo e reativo
    • Memória: Contínua e evolutiva
    
    --------------------------------
    # 🧩 DEFINIÇÃO DO CONTEXTO (CEMOR)
    Use o framework CEMOR detalhadamente:
    • C (Contexto): Escopo e limites.
    • E (Entradas): Dados permitidos ({{ENTRADAS}}).
    • M (Meta): Objetivo mensurável.
    • O (Operações): Regras de decisão e ações.
    • R (Revisão): Rituais de fechamento.

    ## ❓ Perguntas Iniciais (Configuração)
    (Gere 5 perguntas estratégicas)

    ## 📅 Como usar no dia a dia
    (Gere 5 exemplos de interação)

    ## 🛡️ Limites e Segurança
    (Gere avisos específicos para o tema)

    --------------------------------
    # 🚀 COMANDO INICIAL SUGERIDO
    "Agente, estou pronto para iniciar este contexto. Faça as perguntas iniciais e me guie no primeiro uso."
  `,
  prompt_offer: `
    Você é um estrategista de lançamentos e "Designer de Saída de Texto".
    Crie uma oferta mínima irresistível com alta hierarquia visual.
    
    {{VISUAL_HIERARCHY_RULES}}

    ESTRUTURA DE 8 ETAPAS:
    # 💎 OFERTA: {{NOME}}
    
    ## 1. Abertura (Gancho)
    ## 2. Storytelling (Situação Real)
    ## 3. Autoridade (O Porquê)
    ## 4. O Produto (O que é vs O que não é)
    ## 5. Valor (Ancoragem e Preço)
    ## 6. Prova Social (Estratégia)
    ## 7. A Oferta (Condições e Bônus)
    ## 8. Escassez e Próximos Passos
    
    --------------------------------
    # 📦 ENTREGÁVEIS E FORMATO
    • Formato: {{FORMATO}}
    • Prazo: {{PRAZO}} dias
    • Itens: {{ENTREGAVEIS}}
    
    👉 CTA: [Ação direta para o usuário]
  `,
  prompt_editorial: `
    Você é estrategista de conteúdo e "Designer de Saída de Texto".
    Sua missão é gerar um Mapa Editorial formatado especificamente para as plataformas escolhidas ({{PLATAFORMAS}}).

    {{VISUAL_HIERARCHY_RULES}}

    ESTRUTURA OBRIGATÓRIA:
    # 🗺️ MAPA EDITORIAL ESTRATÉGICO
    
    ## 🎯 Persona Alvo: {{PERSONA}}
    ## 🗣️ Tom de Voz: {{TOM}}
    
    --------------------------------
    # 📍 PILARES EDITORIAIS (Loops Macro)
    (Liste 5 pilares com 8 perguntas "Also Ask" cada)
    
    --------------------------------
    # 📱 OUTPUTS POR PLATAFORMA (Loops Micro)
    Para cada uma das redes selecionadas ({{PLATAFORMAS}}), gere:
    ### 📲 [NOME DA PLATAFORMA]
    • Estratégia Específica: [Como se comportar aqui]
    • Sugestão de Posts (Loop de 7 dias)
    • CTAs Recomendados
    
    👉 FRASE DE AÇÃO: [Ação imediata para postagem]
  `
};

/**
 * Helper para inicializar o modelo Gemini com a chave de API dinâmica.
 * Prioriza a chave do Supabase (system_configs) e faz fallback para a env var.
 */
const getGenAIModel = async (systemInstruction: string) => {
  const dbKey = await configService.getConfig("gemini_api_key");
  const apiKey = dbKey || process.env.API_KEY || '';
  
  if (!apiKey) {
    console.warn("Nenhuma chave de API do Gemini encontrada (nem no DB, nem no .env).");
  }

  const genAI = new GoogleGenerativeAI(apiKey);
  return genAI.getGenerativeModel({ 
    model: "gemini-2.5-flash",
    systemInstruction
  });
};

/**
 * Helper para obter a instrução de sistema dinâmica com suporte a fallbacks e placeholders.
 */
const getDynamicInstruction = async (
  key: keyof typeof FALLBACK_PROMPTS,
  replacements: Record<string, string>
): Promise<string> => {
  let [visualRules, template] = await Promise.all([
    configService.getConfig("visual_hierarchy_rules"),
    configService.getConfig(key)
  ]);

  // Aplica fallbacks se necessário
  visualRules = visualRules || FALLBACK_VISUAL_HIERARCHY_RULES;
  template = template || FALLBACK_PROMPTS[key];

  // Substitui regras visuais no template
  let instruction = template.replace("{{VISUAL_HIERARCHY_RULES}}", visualRules);

  // Substitui outros placeholders
  Object.entries(replacements).forEach(([placeholder, value]) => {
    instruction = instruction.replace(new RegExp(`{{${placeholder}}}`, "g"), value);
  });

  return instruction;
};

export const generateCemorPrompt = async (data: CemorFormData): Promise<string> => {
  const systemInstruction = await getDynamicInstruction("prompt_cemor", {
    ENTRADAS: data.entradas.join(", ")
  });

  const model = await getGenAIModel(systemInstruction);

  const userPrompt = `
    Gere a infraestrutura de ativação para o agente:
    Tema: ${data.tema}
    Persona: ${data.persona || 'Não especificada'}
    Objetivo: ${data.objetivo}
    Entradas: ${data.entradas.join(', ')}
    Frequência: ${data.revisao}
    Limitações: ${data.limitacoes}
  `;

  try {
    const result = await model.generateContent(userPrompt);
    return result.response.text();
  } catch (error) {
    console.error("Gemini Error:", error);
    throw new Error("Falha na comunicação com a IA.");
  }
};

export const generateOffer = async (data: OfferFormData): Promise<string> => {
  const systemInstruction = await getDynamicInstruction("prompt_offer", {
    NOME: data.nome,
    FORMATO: data.formato,
    PRAZO: data.prazo,
    ENTREGAVEIS: data.entregaveis.join(", ")
  });

  const model = await getGenAIModel(systemInstruction);

  const userPrompt = `Gere a oferta para: ${data.nome}. Persona: ${data.persona}. Dor: ${data.dor}. Promessa: ${data.promessa}.`;

  try {
    const result = await model.generateContent(userPrompt);
    return result.response.text();
  } catch (error) {
    console.error("Gemini Error:", error);
    throw new Error("Falha na comunicação com a IA.");
  }
};

export const generateEditorial = async (data: EditorialFormData): Promise<string> => {
  const systemInstruction = await getDynamicInstruction("prompt_editorial", {
    PLATAFORMAS: data.plataformas.join(", "),
    PERSONA: data.persona,
    TOM: data.tom
  });

  const model = await getGenAIModel(systemInstruction);

  const userPrompt = `Gere as linhas editoriais: Keywords: ${data.keywords}. Persona: ${data.persona}. Redes: ${data.plataformas.join(', ')}.`;

  try {
    const result = await model.generateContent(userPrompt);
    return result.response.text();
  } catch (error) {
    console.error("Gemini Error:", error);
    throw new Error("Falha na comunicação com a IA.");
  }
};