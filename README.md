# DOMINA.IA Club — Landing Page (Waitlist)

Landing page de captura para a comunidade **DOMINA.IA Club** — comunidade fechada
de IA aplicada a negócios, estilo SKOOL, com **ranking por mérito** (quanto mais
você aplica, mais alto chega).

## Stack

- **Frontend:** HTML/CSS/JS estático (sem build) — on-brand DOMINA.IA
- **Hospedagem:** GitHub Pages + Vercel (auto-deploy via Git)
- **Banco:** Supabase (tabela `waitlist`, RLS com insert anônimo)

## Estrutura

```
index.html          landing page (hero + ranking + benefícios + FAQ + CTA)
assets/config.js    credenciais públicas do Supabase (URL + anon key)
assets/app.js       lógica da waitlist (validação + insert no Supabase)
schema.sql          schema da tabela waitlist (aplicar no Supabase)
vercel.json         config de deploy estático
```

## Configurar o Supabase

1. Criar projeto no Supabase e aplicar `schema.sql` (SQL Editor)
2. Em `assets/config.js`, trocar os placeholders:
   - `__SUPABASE_URL__` → Project URL
   - `__SUPABASE_ANON_KEY__` → anon/public key
3. A anon key é **pública por design** — a segurança vem do RLS (só INSERT anônimo).

> Enquanto as keys forem placeholder, o formulário roda em **modo demo** (valida mas não grava).

## Deploy

- **Vercel:** `vercel deploy --prod` (ou auto-deploy a cada push, se o repo estiver conectado)
- **GitHub Pages:** Settings → Pages → branch `main` / root

## Roadmap

LP de waitlist é a Fase 0. O sistema da comunidade (cursos, ranking, auth) vem depois.
