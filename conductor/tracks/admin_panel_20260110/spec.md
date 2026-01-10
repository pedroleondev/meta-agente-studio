# Spec: Painel Administrativo e Gestão Dinâmica

## Visão Geral
Este track visa remover os meta-prompts (systemInstructions) e chaves de API do código estático, movendo-os para uma camada de gestão administrativa persistida no Supabase. Isso permitirá que o administrador ajuste a inteligência do sistema e configure chaves de API sem necessidade de deploy.

## Objetivos
1.  **Centralização de Configurações:** Criar uma tabela no Supabase para armazenar chaves de API e instruções de sistema.
2.  **Interface Administrativa:** Implementar uma nova aba ou rota acessível apenas por usuários administradores.
3.  **Refatoração de Serviços:** Atualizar o `geminiService.ts` para consumir as instruções do banco de dados em vez de constantes locais.
4.  **Segurança:** Garantir que apenas administradores autenticados possam visualizar/editar essas configurações.

## Requisitos Funcionais
*   **Gestão de Prompts:** Listar, editar e salvar as instruções do CEMOR, Oferta e Editorial.
*   **Gestão de Chaves:** Campos para atualizar `GEMINI_API_KEY` e chaves do Supabase (se aplicável).
*   **Toggle de Ativação:** Opção para ativar/desativar novos modelos ou funcionalidades via admin.

## Requisitos Técnicos
*   **Banco de Dados:** Nova tabela `system_configs` no Supabase.
*   **Segurança:** RLS (Row Level Security) no Supabase para proteger a tabela de acessos não autorizados.
*   **UI:** Componente `TabAdmin.tsx` seguindo o padrão visual do projeto.
