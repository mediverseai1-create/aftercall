-- Table access for signed-in users and the server. Row level security (schema.sql) decides which rows.
-- Needed because newer Supabase projects do not grant this automatically. Safe to run more than once.
grant usage on schema public to authenticated, service_role;
grant select, insert, update, delete on all tables in schema public to authenticated, service_role;
grant usage, select on all sequences in schema public to authenticated, service_role;
