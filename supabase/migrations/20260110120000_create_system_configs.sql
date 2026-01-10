create table system_configs (
  key text primary key,
  value text not null,
  description text,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

comment on table system_configs is 'Armazena configurações do sistema, como prompts e chaves de API.';
