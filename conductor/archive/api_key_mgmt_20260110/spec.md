# Spec: Gestão de Chave de API e Limpeza de Banco

## Visão Geral
Este track foca na finalização da aba Admin, permitindo a gestão dinâmica da chave de API do Gemini através da tabela `system_configs`. Além disso, inclui a limpeza do banco de dados removendo a tabela `app_settings` que foi criada incorretamente.

## Objetivos
1.  **Persistência da Chave:** Adicionar a entrada `gemini_api_key` na tabela `system_configs`.
2.  **Consumo Dinâmico:** Garantir que o `geminiService.ts` priorize a chave do banco de dados antes de recorrer à variável de ambiente.
3.  **Limpeza de Infra:** Remover a tabela `app_settings` do Supabase para manter o esquema limpo.

## Requisitos Funcionais
*   **Interface Admin:** O campo para `gemini_api_key` deve aparecer automaticamente na `TabAdmin` (devido à lógica dinâmica de listagem).
*   **Segurança Visual:** A chave deve permanecer mascarada por padrão, sendo revelada apenas via ícone de alternância (já funcional).
*   **Funcionamento em Tempo Real:** Alterar a chave no Admin deve impactar imediatamente as próximas gerações de prompt sem necessidade de novo deploy.

## Requisitos Técnicos
*   **SQL:** Migration para remover `app_settings` e inserir a chave inicial (seed) na `system_configs`.
*   **Service:** Ajustar a inicialização do `GoogleGenerativeAI` no `geminiService.ts` para buscar a chave via `configService` em cada requisição ou de forma reativa.

## Critérios de Aceite
*   [ ] Tabela `app_settings` removida com sucesso.
*   [ ] Campo `gemini_api_key` visível e editável no Painel Admin.
*   [ ] Geração de prompts funcionando corretamente após alteração da chave no Admin.
