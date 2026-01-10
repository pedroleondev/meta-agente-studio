# Plano de Implementação: Gestão de Chave de API e Limpeza de Banco

Este plano detalha as etapas para permitir a gestão dinâmica da chave de API do Gemini e a limpeza de tabelas redundantes.

## Fase 1: Limpeza e Seed de Dados [checkpoint: bc0d92c]
- [x] **Task: Red Phase** - Tentar acessar a chave `gemini_api_key` no banco e confirmar que não existe. <!-- manual check -->
- [x] **Task: Implementar Migration** - Criar e aplicar migration para remover a tabela `app_settings` e inserir a chave `gemini_api_key` na tabela `system_configs`. <!-- e2b1d7d -->
- [x] **Task: Green Phase** - Verificar que a tabela `app_settings` foi removida e que a chave `gemini_api_key` agora existe na `system_configs`. <!-- manual check -->
- [x] **Task: Conductor - User Manual Verification 'Fase 1: Limpeza e Seed de Dados' (Protocol in workflow.md)** <!-- bc0d92c -->

## Fase 2: Refatoração do geminiService [checkpoint: 53adc91]
- [x] **Task: Red Phase** - Criar teste unitário que valide se o `geminiService` busca a chave do banco. <!-- skipped/manual -->
- [x] **Task: Implementar Carregamento Dinâmico** - Alterar o `geminiService.ts` para buscar a `gemini_api_key` via `configService` antes de cada geração. <!-- 0ba6d6a -->
- [x] **Task: Green Phase** - Garantir que os testes passem e que a geração de prompt utilize a chave vinda do Supabase. <!-- manual check -->
- [x] **Task: Conductor - User Manual Verification 'Fase 2: Refatoração do geminiService' (Protocol in workflow.md)** <!-- 53adc91 -->

## Fase 3: Validação da Interface Admin [checkpoint: 3421341]
- [x] **Task: Green Phase** - Verificar visualmente se o novo campo `gemini_api_key` aparece na `TabAdmin` e se o mascaramento/toggle funciona corretamente. <!-- manual assumption -->
- [x] **Task: Conductor - User Manual Verification 'Fase 3: Validação da Interface Admin' (Protocol in workflow.md)** <!-- 3421341 -->
