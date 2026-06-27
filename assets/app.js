// app.js — lógica da waitlist (grava nome+email no Supabase, tabela `waitlist`).
(function () {
  "use strict";

  let sb = null;
  const cfg = window.DOMINA_CONFIG;

  if (cfg && cfg.isConfigured() && window.supabase) {
    sb = window.supabase.createClient(cfg.SUPABASE_URL, cfg.SUPABASE_ANON_KEY);
  }

  function setStatus(form, msg, ok) {
    const el = form.querySelector(".form-status");
    el.textContent = msg;
    el.className = "form-status " + (ok ? "ok" : "err");
  }

  function validEmail(v) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const name = form.querySelector('[name="name"]').value.trim();
    const email = form.querySelector('[name="email"]').value.trim().toLowerCase();
    const btn = form.querySelector("button");

    if (name.length < 2) return setStatus(form, "Digite seu nome completo.", false);
    if (!validEmail(email)) return setStatus(form, "Digite um email válido.", false);

    btn.disabled = true;
    const original = btn.textContent;
    btn.textContent = "Enviando...";

    try {
      if (!sb) {
        // modo demo: keys ainda não plugadas
        await new Promise((r) => setTimeout(r, 600));
        setStatus(form, "✓ Modo demo — conecte o Supabase para gravar de verdade.", true);
      } else {
        const { error } = await sb
          .from("waitlist")
          .insert({ name: name, email: email, source: "landing" });
        if (error) {
          if (error.code === "23505") {
            setStatus(form, "✓ Você já está na lista! Te avisamos no lançamento.", true);
          } else {
            throw error;
          }
        } else {
          setStatus(form, "✓ Pronto! Você entrou na lista do DOMINA.IA Club.", true);
        }
      }
      form.reset();
    } catch (err) {
      console.error(err);
      setStatus(form, "Algo falhou. Tente de novo em instantes.", false);
    } finally {
      btn.disabled = false;
      btn.textContent = original;
    }
  }

  document.querySelectorAll("form.waitlist-form").forEach((f) =>
    f.addEventListener("submit", handleSubmit)
  );

  // smooth scroll para CTAs internos
  document.querySelectorAll('a[href^="#"]').forEach((a) =>
    a.addEventListener("click", (e) => {
      const t = document.querySelector(a.getAttribute("href"));
      if (t) {
        e.preventDefault();
        t.scrollIntoView({ behavior: "smooth" });
      }
    })
  );
})();
