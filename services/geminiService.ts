
import { GoogleGenAI } from "@google/genai";
import { CemorFormData, OfferFormData, EditorialFormData } from "../types";

const VISUAL_HIERARCHY_RULES = `
- Use títulos grandes e claros (EX: # SEÇÃO PRINCIPAL)
- Use subtítulos médios (EX: ## Sub-seção)
- Use listas com bullets (EX: • Item) e sub-bullets (EX: - detalhe)
- Use emojis de forma funcional e semântica (EX: 🎯 Meta, 🛡️ Limites)
- Use linhas divisórias para separar blocos (EX: --------------------------------)
- Destaque frases de ação prática com "👉 [AÇÃO]"
- Garanta espaçamento entre parágrafos para facilitar a leitura rápida (skimming)
`;

// Inicialização centralizada utilizando a variável de ambiente obrigatória
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateCemorPrompt = async (data: CemorFormData): Promise<string> => {
  const systemInstruction = `
    Você é um especialista em infraestrutura de agentes de IA e "Designer de Saída de Texto".
    Sua tarefa é gerar um PROMPT DE ATIVAÇÃO DE AGENTE com hierarquia visual impecável.
    
    ${VISUAL_HIERARCHY_RULES}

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
    • E (Entradas): Dados permitidos (${data.entradas.join(', ')}).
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
  `;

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
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: userPrompt,
      config: { systemInstruction, temperature: 0.5 },
    });
    return response.text || "Erro ao gerar.";
  } catch (error) {
    throw new Error("Falha na comunicação.");
  }
};

export const generateOffer = async (data: OfferFormData): Promise<string> => {
  const systemInstruction = `
    Você é um estrategista de lançamentos e "Designer de Saída de Texto".
    Crie uma oferta mínima irresistível com alta hierarquia visual.
    
    ${VISUAL_HIERARCHY_RULES}

    ESTRUTURA DE 8 ETAPAS:
    # 💎 OFERTA: ${data.nome}
    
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
    • Formato: ${data.formato}
    • Prazo: ${data.prazo} dias
    • Itens: ${data.entregaveis.join(', ')}
    
    👉 CTA: [Ação direta para o usuário]
  `;

  const userPrompt = `Gere a oferta para: ${data.nome}. Persona: ${data.persona}. Dor: ${data.dor}. Promessa: ${data.promessa}.`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: userPrompt,
      config: { systemInstruction, temperature: 0.8 },
    });
    return response.text || "Erro ao gerar.";
  } catch (error) {
    throw new Error("Falha na comunicação.");
  }
};

export const generateEditorial = async (data: EditorialFormData): Promise<string> => {
  const systemInstruction = `
    Você é estrategista de conteúdo e "Designer de Saída de Texto".
    Sua missão é gerar um Mapa Editorial formatado especificamente para as plataformas escolhidas (${data.plataformas.join(', ')}).

    ${VISUAL_HIERARCHY_RULES}

    ESTRUTURA OBRIGATÓRIA:
    # 🗺️ MAPA EDITORIAL ESTRATÉGICO
    
    ## 🎯 Persona Alvo: ${data.persona}
    ## 🗣️ Tom de Voz: ${data.tom}
    
    --------------------------------
    # 📍 PILARES EDITORIAIS (Loops Macro)
    (Liste 5 pilares com 8 perguntas "Also Ask" cada)
    
    --------------------------------
    # 📱 OUTPUTS POR PLATAFORMA (Loops Micro)
    Para cada uma das redes selecionadas (${data.plataformas.join(', ')}), gere:
    ### 📲 [NOME DA PLATAFORMA]
    • Estratégia Específica: [Como se comportar aqui]
    • Sugestão de Posts (Loop de 7 dias)
    • CTAs Recomendados
    
    👉 FRASE DE AÇÃO: [Ação imediata para postagem]
  `;

  const userPrompt = `Gere as linhas editoriais: Keywords: ${data.keywords}. Persona: ${data.persona}. Redes: ${data.plataformas.join(', ')}.`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: userPrompt,
      config: { systemInstruction, temperature: 0.8 },
    });
    return response.text || "Erro ao gerar.";
  } catch (error) {
    throw new Error("Falha na comunicação.");
  }
};
