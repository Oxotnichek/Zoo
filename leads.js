import { LEADS_WEBHOOK, SITE } from "./site.config.js";

const LEADS_KEY = "zoodomik-leads";

function loadLeads() {
  try {
    return JSON.parse(localStorage.getItem(LEADS_KEY) || "[]");
  } catch {
    return [];
  }
}

function saveLeadLocal(payload) {
  const list = loadLeads();
  list.unshift({ ...payload, savedAt: new Date().toISOString() });
  localStorage.setItem(LEADS_KEY, JSON.stringify(list.slice(0, 50)));
}

/** Отправка заявки: webhook (если задан) + локальная копия + mailto-fallback */
export async function submitLead(type, data) {
  const payload = {
    type,
    shop: SITE.name,
    ...data,
    city: data.city || undefined,
    createdAt: new Date().toISOString(),
    page: typeof location !== "undefined" ? location.href : SITE.url,
  };

  saveLeadLocal(payload);

  if (LEADS_WEBHOOK) {
    const res = await fetch(LEADS_WEBHOOK, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(payload),
    });
    if (!res.ok) throw new Error(`Webhook ${res.status}`);
    return { ok: true, via: "webhook" };
  }

  // Без webhook заявка всё равно сохранена локально — для демо/офлайн.
  // На проде задайте VITE_LEADS_WEBHOOK (Formspree / Getform / свой API).
  return { ok: true, via: "local" };
}

export function orderSummary(cart, formatPrice) {
  const lines = cart.map(
    (i) => `• ${i.name || i.id} × ${i.qty} — ${formatPrice ? formatPrice(i.price * i.qty) : i.price * i.qty}`
  );
  return lines.join("\n");
}
