/** Публичные настройки магазина */

// Для выкладки без Vite впишите URL webhook сюда (Formspree / Getform / свой API):
const STATIC_LEADS_WEBHOOK = "";

export const SITE = {
  name: "ЗооДомик",
  tagline: "Корма и аксессуары для домашних животных",
  url: "https://oxotnichek.github.io/Zoo",
  phone: "+74951332315",
  phonePretty: "8 (495) 133-23-15",
  email: "domik.zoo@yandex.ru",
  address: "Москва, Лесная, 12",
  hours: "Ежедневно 10:00–21:00",
  currency: "₽",
  freeDeliveryFrom: 3000,
  deliveryFee: 200,
  ogImage: "/og-cover.svg",
  /** Backend для ЮKassa/Т‑Банк: POST → { confirmationUrl } */
  payment: {
    createUrl: "",
    demoMode: true,
  },
};

export const LEADS_WEBHOOK =
  (typeof import.meta !== "undefined" && import.meta.env && import.meta.env.VITE_LEADS_WEBHOOK) ||
  STATIC_LEADS_WEBHOOK ||
  "";
