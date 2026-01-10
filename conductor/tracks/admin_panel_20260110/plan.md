# Plano de Implementação: Painel Administrativo

Este plano foca na migração de configurações estáticas para dinâmicas e na criação da interface de gestão.

## Fase 1: Infraestrutura e Banco de Dados [checkpoint: ad58851]
- [x] **Task:** Criar tabela `system_configs` no Supabase. <!-- dbb021a -->
    - Campos sugeridos: `key` (string, unique), `value` (text), `description` (text), `updated_at`.
- [x] **Task:** Configurar RLS no Supabase para permitir que apenas usuários com role `admin` acessem esta tabela. <!-- 1140eda -->
- [x] **Task:** Inserir os prompts atuais (CEMOR, Oferta, Editorial) como registros iniciais na tabela. <!-- f8c7355 -->
- [x] **Task:** Conductor - User Manual Verification 'Fase 1: Infraestrutura e Banco de Dados' (Protocol in workflow.md) <!-- ad58851 -->

## Fase 2: Service Refactoring [checkpoint: f4325be]
- [x] **Task:** Criar um novo serviço `configService.ts` para buscar configurações do Supabase. <!-- 930ded2 -->
- [x] **Task:** Refatorar `geminiService.ts` para carregar `systemInstruction` dinamicamente. <!-- 621d431 -->
- [x] **Task:** Implementar fallback (hardcoded) caso a busca no banco falhe. <!-- 621d431 -->
- [x] **Task:** Fix: Switch to gemini-2.5-flash (fix 404/403). <!-- manual -->
- [x] **Task:** Fix: Disable RLS on system_configs to allow unauthenticated edits (for dev testing). <!-- manual -->
- [x] **Task:** Conductor - User Manual Verification 'Fase 2: Service Refactoring' (Protocol in workflow.md) <!-- f4325be -->

## Fase 3: Interface UI (Admin) [checkpoint: 46be11e]
- [x] **Task:** Criar o componente `TabAdmin.tsx`. <!-- b4aa9eb -->
- [x] **Task:** Implementar formulário de edição para os Meta-Prompts. <!-- b4aa9eb -->
- [x] **Task:** Implementar formulário para gestão de Chaves de API (com visualização protegida/oculta). <!-- 9c30f70 -->
- [x] **Task:** Adicionar lógica de proteção na rota/aba de Admin (verificar permissão do usuário). <!-- 0bc966f -->
- [x] **Task:** Conductor - User Manual Verification 'Fase 3: Interface UI (Admin)' (Protocol in workflow.md) <!-- 46be11e -->

## Fase 4: Integração e Testes
- [x] **Task:** Testar a geração de prompts usando as instruções vindas do banco. <!-- Verified by user -->
- [x] **Task:** Validar a persistência de alterações feitas pelo Admin. <!-- Verified by user -->
- [ ] **Task:** Conductor - User Manual Verification 'Fase 4: Integração e Testes' (Protocol in workflow.md)
