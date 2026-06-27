// config.js — credenciais públicas do Supabase (anon key é pública por design).
// Preenchido na etapa de criação do banco. Placeholders abaixo até lá.
window.DOMINA_CONFIG = {
  SUPABASE_URL: "__SUPABASE_URL__",
  SUPABASE_ANON_KEY: "__SUPABASE_ANON_KEY__",
  // quando as keys ainda são placeholder, o form entra em modo "demo" (não grava)
  isConfigured() {
    return !this.SUPABASE_URL.startsWith("__") && !this.SUPABASE_ANON_KEY.startsWith("__");
  }
};
