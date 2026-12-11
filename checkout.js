import { SITE } from "./site.config.js";

const ORDERS_KEY = "zoodomik-orders";

export const DELIVERY_OPTIONS = [
  {
    id: "courier",
    title: "Курьер",
    hint: "Обычно на следующий день",
    baseFee: SITE.deliveryFee ?? 200,
  },
  {
    id: "pickup",
    title: "Самовывоз",
    hint: SITE.address,
    baseFee: 0,
  },
];

export const PAYMENT_OPTIONS = [
  {
    id: "online",
    title: "Картой онлайн",
    hint: "Visa, Mastercard, Мир",
    online: true,
  },
  {
    id: "sbp",
    title: "СБП",
    hint: "Оплата через приложение банка",
    online: true,
  },
  {
    id: "cod_cash",
    title: "Наличными при получении",
    hint: "Курьеру или в пункте выдачи",
    online: false,
  },
  {
    id: "cod_card",
    title: "Картой при получении",
    hint: "Терминал у курьера / на кассе",
    online: false,
  },
];

export function deliveryFee(deliveryId, goodsSum) {
  const opt = DELIVERY_OPTIONS.find((d) => d.id === deliveryId) || DELIVERY_OPTIONS[0];
  if (opt.id === "pickup") return 0;
  if (goodsSum >= (SITE.freeDeliveryFrom || 3000)) return 0;
  return opt.baseFee;
}

export function makeOrderId() {
  const n = Date.now().toString(36).toUpperCase().slice(-6);
  const r = Math.floor(Math.random() * 90 + 10);
  return `ZD-${n}${r}`;
}

export function loadOrders() {
  try {
    return JSON.parse(localStorage.getItem(ORDERS_KEY) || "[]");
  } catch {
    return [];
  }
}

export function saveOrder(order) {
  const list = loadOrders();
  list.unshift(order);
  localStorage.setItem(ORDERS_KEY, JSON.stringify(list.slice(0, 30)));
  return order;
}

export function updateOrder(id, patch) {
  const list = loadOrders().map((o) => (o.id === id ? { ...o, ...patch } : o));
  localStorage.setItem(ORDERS_KEY, JSON.stringify(list));
  return list.find((o) => o.id === id);
}

/**
 * Онлайн-оплата.
 * Если задан SITE.payment.createUrl — POST на ваш backend (ЮKassa и т.п.).
 * Иначе демо-оплата: имитация успешного платежа.
 */
export async function startOnlinePayment(order) {
  const endpoint = SITE.payment?.createUrl || "";
  if (endpoint) {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        orderId: order.id,
        amount: order.total,
        description: `Заказ ${order.id} · ${SITE.name}`,
        returnUrl: `${SITE.url}/?paid=${order.id}`,
        customer: { name: order.name, phone: order.phone, email: order.email },
        paymentMethod: order.payment,
      }),
    });
    if (!res.ok) throw new Error(`Payment API ${res.status}`);
    const data = await res.json();
    if (data.confirmationUrl) {
      location.href = data.confirmationUrl;
      return { ok: true, via: "redirect" };
    }
    throw new Error("No confirmationUrl");
  }

  // Демо: короткая «оплата» без реального эквайринга
  await new Promise((r) => setTimeout(r, 900));
  return {
    ok: true,
    via: "demo",
    paymentId: `demo_${order.id}`,
    paidAt: new Date().toISOString(),
  };
}

export function paymentLabel(id) {
  return PAYMENT_OPTIONS.find((p) => p.id === id)?.title || id;
}

export function deliveryLabel(id) {
  return DELIVERY_OPTIONS.find((d) => d.id === id)?.title || id;
}
