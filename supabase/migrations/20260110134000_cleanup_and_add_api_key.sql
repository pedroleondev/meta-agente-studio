-- Remover a tabela app_settings redundante
DROP TABLE IF EXISTS app_settings;

-- Inserir a chave de configuração para a API do Gemini
INSERT INTO system_configs (key, value, description)
VALUES (
  'gemini_api_key', 
  '', 
  'Chave de API do Google Gemini. Se preenchido, terá prioridade sobre a variável de ambiente.'
)
ON CONFLICT (key) DO NOTHING;
