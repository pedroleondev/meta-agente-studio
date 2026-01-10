drop policy "Enable read access for admins" on system_configs;

create policy "Enable read access for all users"
  on system_configs
  for select
  to public
  using (true);
