# Diretrizes do Produto: Meta Agente Studio

## 1. Princípios de Experiência (UX) & Design

### Identidade Visual
*   **Minimalismo Funcional:** O design deve desaparecer para que o conteúdo (prompts) brilhe. Mantenha a interface limpa, sem distrações desnecessárias.
*   **Hierarquia Clara:** Use variações tipográficas (tamanho, peso) para guiar o olhar do usuário. Títulos devem ser inconfundíveis; corpo de texto deve ser legível.
*   **Cores:** Mantenha a paleta atual (Slate/Blue/White) para consistência e conforto visual.

### Interação & Feedback
*   **Feedback Imediato:** Toda ação (gerar, salvar, copiar) deve ter uma resposta visual instantânea (toasts, spinners, mudanças de estado em botões). O usuário nunca deve ficar em dúvida se algo funcionou.
*   **Responsividade & Acessibilidade:**
    *   **Mobile-First:** A navegação e a leitura devem ser perfeitas em dispositivos móveis (Android/iOS), com áreas de toque adequadas.
    *   **Contraste:** Garanta alto contraste entre texto e fundo para legibilidade em qualquer ambiente.

### Tom de Voz do Sistema
*   **O Mentor Prático:** A comunicação do sistema deve ser uma mistura equilibrada de **Inspirador/Educativo** com **Direto/Minimalista**.
    *   *Ex:* "Seu prompt está pronto para teste." (Em vez de "O processamento do seu input foi concluído com sucesso.")
    *   *Ex:* "Defina o objetivo para guiar a IA." (Em vez de "Campo obrigatório: Objetivo.")

---

## 2. Diretrizes de Engenharia de Prompt (IA)

### A Mentalidade "Output Pronto para Uso"
O valor central do Meta Agente Studio é entregar textos que o usuário possa copiar e colar imediatamente para obter resultados.

### Regras de Ouro para Geração
1.  **Estrutura, não Rigidez:** Siga frameworks mentais (como o exemplo abaixo), mas adapte-se ao contexto do usuário.
2.  **Zero Gordura:** Evite introduções ("Claro! Aqui está..."), disclaimers genéricos ("Lembre-se que sou uma IA...") ou conclusões motivacionais desnecessárias.
3.  **Visualmente Rico:** Use Markdown (negrito, listas, títulos) e Emojis funcionais para "quebrar" o texto e facilitar o escaneamento.
4.  **Anti-Alucinação:** Instrua a IA a ater-se estritamente aos dados fornecidos ou a pedir esclarecimentos se faltar informação crítica.

### Template Mestre de Output (Exemplo)

```markdown
# ⚡ [NOME DO AGENTE/TEMA] ATIVADO

## 🎯 MODO DE OPERAÇÃO
• [Regra comportamental 1 - Direta]
• [Regra comportamental 2 - Específica]
• [Regra comportamental 3 - Acionável]

## 📋 SUAS AÇÕES PRIORITÁRIAS
1. [Ação 1]
2. [Ação 2]
3. [Ação 3]
4. [Critério de sucesso]

👉 PRIMEIRA PERGUNTA: "[Pergunta contextualizadora obrigatória?]"
```

*Regras de Aplicação:*
*   ✅ Tom imperativo.
*   ✅ Uso de variáveis dinâmicas claras (`{{VARIAVEL}}`).
*   ✅ Foco total na ativação da persona.

---

## 3. Diretrizes de Desenvolvimento

### Qualidade de Código
*   **Componentização:** Mantenha componentes pequenos e focados. Separe lógica de negócio (Services) da UI (Components).
*   **Tipagem:** Use TypeScript estrito. Evite `any` sempre que possível. Defina interfaces claras para todos os dados de formulário e respostas da API.

### Gestão de Estado & Dados
*   **Supabase como Fonte da Verdade:** O banco de dados é a autoridade final. O estado local (React) deve refletir ou sincronizar com o Supabase.
*   **Segurança:** Nunca exponha chaves de API sensíveis ou lógica de admin no client-side sem proteção adequada (RLS, Auth).
