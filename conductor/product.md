# Guia do Produto: Meta Agente Studio

## Conceito Inicial
O objetivo é criar um sistema/SaaS/Studio no qual metaprodutores ou meta-afiliados consigam gerar contexto de teste ou uso para seus agentes de IA, criação do pitch de oferta ou landing page do agente e linha editorial, para que possam ter resultado desde a criação do agente, uso do agente, oferta do agente e criação de conteúdo do agente.

## Visão
O Meta Agente Studio é a ponte essencial entre o ecossistema Meta Agente 360 e resultados práticos com IA. Ele capacita Metaprodutores e Meta-afiliados a superarem a "síndrome da folha em branco" ao estruturar profissionalmente os contextos de seus agentes (Prompts/Mini-agentes), ofertas de marketing e estratégias editoriais em uma plataforma unificada e intuitiva.

## Público-Alvo
*   **Metaprodutores & Meta-afiliados:** Membros do ecossistema Meta Agente 360 que gerenciam agentes via WhatsApp, mas têm dificuldade em criar prompts eficientes para seus "mini-agentes" (até 100 contextos).
*   **Criadores de IA:** Pessoas que buscam profissionalizar seus processos de criação de MVP, testes e monetização.

## Pilares e Funcionalidades Core

### 1. A Trindade da Criação (Core Atual)
*   **Gerador Framework CEMOR:** Estruturação de contextos (Contexto, Entradas, Meta, Operações, Revisão) para gerar prompts de alta qualidade.
*   **Gerador de Ofertas:** Criação automatizada de pitches de vendas e copy de landing pages baseada na proposta de valor do agente.
*   **Gerador Editorial:** Planejamento estratégico de conteúdo para promover o agente em diversas plataformas.

### 2. Gestão Dinâmica do Sistema (Nova Prioridade)
*   **Painel Administrativo:** Interface dedicada para administradores gerenciarem as `systemInstructions` (Meta-Prompts) que alimentam os geradores CEMOR, Oferta e Editorial.
    *   **Migração:** Mover os prompts atualmente fixos no código para o Supabase.
    *   **Atualizações em Tempo Real:** Permitir o ajuste da lógica de geração sem necessidade de novo deploy.
    *   **Gestão de Chaves:** Atualização dinâmica e segura da API Key do Gemini via interface.

### 3. Comunidade e Compartilhamento de Conhecimento (Nova Prioridade)
*   **Biblioteca de Prompts:** Um espaço estilo marketplace onde usuários podem:
    *   Publicar seus melhores prompts de agentes.
    *   Copiar prompts "Verificados" ou bem avaliados pela comunidade para seu histórico pessoal.
    *   Filtrar por categorias (Vendas, Suporte, Produtividade).
*   **Prova Social:** Sistema de "Curtidas" e contadores de cópias para destacar prompts valiosos.

### 4. Gestão de Ativos Pessoais
*   **Histórico e Versionamento:** Salvar, editar, favoritar e controlar versões dos prompts gerados.
*   **Integração com Ecossistema:** (Futuro) Integração direta via Webhook/API para enviar contextos gerados diretamente para o Meta Agente 360.

## Experiência do Usuário (UX/UI)
*   **Identidade Visual:** Limpa, minimalista e focada na geração e leitura de texto (livre de distrações).
*   **Cores:** Manter a paleta atual (Ardósia/Azul/Branco) com a qual os usuários já estão familiarizados.
*   **Interface da Biblioteca:** Layout baseado em cards, enfatizando clareza e ações rápidas (Copiar, Curtir, Visualizar).

## Modelo de Negócio e Controle de Acesso
*   **Modelo de Acesso Híbrido:**
    *   **Acesso Legado/VIP:** Baseado em tokens ou concessão manual para Metaprodutores existentes (Ilimitado ou por tempo determinado).
    *   **Assinatura (SaaS):** Integração com gateways de pagamento (Eduzz via n8n) para automatizar o acesso após a assinatura.
*   **Segurança de Autenticação:**
    *   Restringir o registro no Supabase Auth para evitar cadastros indiscriminados.
    *   Implementar fluxos de registro apenas por convite ou confirmação de pagamento (Verificação de e-mail + Verificação de Roles).

## Métricas de Sucesso
*   Redução no tempo de lançamento (time-to-market) de novos agentes criados por Metaprodutores.
*   Aumento no número de "mini-agentes" ativos implantados no ecossistema Meta Agente 360.
*   Engajamento dos usuários com a Biblioteca da Comunidade (Compartilhamentos e Cópias).