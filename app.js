import {
  PRODUCTS,
  getVariant,
  productGallery,
  productPrice,
  productVariants,
} from "./products.js";
import { SITE } from "./site.config.js";
import { submitLead } from "./leads.js";
import {
  DELIVERY_OPTIONS,
  PAYMENT_OPTIONS,
  deliveryFee,
  deliveryLabel,
  loadOrders,
  makeOrderId,
  paymentLabel,
  saveOrder,
  startOnlinePayment,
  updateOrder,
} from "./checkout.js";

const CATEGORIES = [
  {
    id: "cats",
    name: "Для кошек",
    hint: "Сухой и влажный корм, лакомства и аксессуары",
    image: "categories/cats.jpg?v=2",
  },
  {
    id: "dogs",
    name: "Для собак",
    hint: "Сухой и влажный корм, лакомства и аксессуары",
    image: "categories/dogs.jpg?v=2",
  },
  {
    id: "rodents",
    name: "Для грызунов",
    hint: "Корма, средства гигиены и косметика",
    image: "categories/rodents.jpg?v=2",
  },
  {
    id: "fish",
    name: "Для рыб",
    hint: "Оборудование, декор, корма и грунт",
    image: "categories/fish.jpg?v=2",
  },
  {
    id: "birds",
    name: "Для птиц",
    hint: "Корма и лакомства для попугаев и других птиц",
    image: "categories/birds.jpg?v=2",
  },
  {
    id: "horses",
    name: "Для лошадей",
    hint: "Средства гигиены и косметика",
    image: "categories/horses.jpg?v=2",
  },
];

const BRANDS = ["Royal Canin", "Grandorf", "Pro Plan", "Almo Nature", "Taormina", "Whiskas", "Monge", "Pedigree"];

const NEWS = [
  { date: "10.11.2026", title: "Подарок к каждому заказу от 2 000 ₽", text: "До конца месяца кладём лакомство в заказ при сумме от 2 000 ₽." },
  { date: "02.11.2026", title: "Бонусная программа обновлена", text: "Теперь 5% баллами возвращается на следующую покупку." },
  { date: "20.10.2026", title: "Новые пункты выдачи в Москве", text: "Добавили 8 точек самовывоза и постаматы 5Post." },
];

const REVIEWS = [
  {
    name: "Анна К.",
    level: "Знаток города 8 уровня",
    rating: 5,
    date: "14 ноября",
    text: "Брала 4 кг Sterilised, привезли на следующий день к 11. Пакет без вмятин, срок нормальный. Мурка пару дней принюхивалась, сейчас жрёт как обычно. В чат писала глупый вопрос про переход с другого корма — ответили по делу, без воды.",
    useful: 12,
    useless: 0,
    reply: {
      date: "15 ноября",
      text: "Анна, спасибо! Рады, что Мурка освоилась. Если понадобится помощь с рационом — пишите в чат, мы на связи.",
    },
  },
  {
    name: "Игорь",
    level: "Знаток города 4 уровня",
    rating: 5,
    date: "9 ноября",
    text: "Уже третий раз беру Grandorf Mini. Раньше таскался по офлайну, тут хотя бы не надо полдня сравнивать ценники. Единственное — курьер чуть задержался, но предупредил сам в вотсап. Для меня ок.",
    useful: 7,
    useless: 1,
  },
  {
    name: "Марина С.",
    level: "",
    rating: 4,
    date: "2 ноября",
    text: "Забирали с Лесной. Нашли быстро, заказ собрали аккуратно. Минус звезда просто потому что хомячьего корма на полке было два варианта и оба почти пустые, пришлось брать что осталось. Зато консультант честно сказал, что завтра подвезут.",
    useful: 4,
    useless: 0,
    reply: {
      date: "2 ноября",
      text: "Марина, спасибо за отзыв. Хомячий корм довезли на следующий день — теперь держим запас побольше.",
    },
  },
  {
    name: "Дима",
    level: "Знаток города 2 уровня",
    rating: 5,
    date: "29 октября",
    text: "Сёмка вечно гадил мимо лотка на любом корме из супермаркета. Перешли на Sensible по совету из переписки — за неделю стало спокойнее, стул нормальный. Не реклама, просто впервые за полгода не пахнет во всей квартире 😅",
    useful: 19,
    useless: 2,
  },
  {
    name: "Елена",
    level: "",
    rating: 5,
    date: "19 октября",
    text: "Заказывала корм и деревянную жердочку в одном заказе в Мытищи. Жердочку положили отдельно, чтобы не погнуло. Кеша уже сидит, довольный. По цене доставки тоже нормально.",
    useful: 3,
    useless: 0,
  },
  {
    name: "Павел Н.",
    level: "Знаток города 5 уровня",
    rating: 3,
    date: "11 октября",
    text: "Корм норм, Нора ест. Но в первый раз перепутали вес — привезли 3 кг вместо 7. Перезвонили, на следующий день довезли нужное и забрали лишнее без скандала. За это плюс, за путаницу минус. В целом закажу ещё, но смотрите комплектацию.",
    useful: 8,
    useless: 1,
    reply: {
      date: "11 октября",
      text: "Павел, извините за путаницу с весом. Проверили сборку заказа, усилили контроль. Спасибо, что остаётесь с нами.",
    },
  },
];

const CITIES = ["Москва", "Санкт-Петербург", "Казань", "Нижний Новгород", "Екатеринбург"];

const STORES = [
  {
    id: "lesnaya",
    title: "Магазин на Лесной",
    address: "Москва, ул. Лесная, 12",
    hours: "10:00–21:00",
    lat: 55.7789,
    lon: 37.5955,
  },
  {
    id: "mira",
    title: "Пункт выдачи · Проспект Мира",
    address: "Москва, просп. Мира, 40",
    hours: "10:00–21:00",
    lat: 55.7812,
    lon: 37.6335,
  },
  {
    id: "sushchevsky",
    title: "Пункт выдачи · Сущевский Вал",
    address: "Москва, ул. Сущевский Вал, 5",
    hours: "10:00–21:00",
    lat: 55.7925,
    lon: 37.6008,
  },
  {
    id: "vavilova",
    title: "Пункт выдачи · Вавилова",
    address: "Москва, ул. Вавилова, 19",
    hours: "10:00–21:00",
    lat: 55.7035,
    lon: 37.586,
  },
];

const PET_LABEL = Object.fromEntries(CATEGORIES.map((c) => [c.id, c.name]));
const TYPE_LABEL = { food: "Корм", treat: "Лакомства", accessory: "Аксессуары" };

const VIEWS = ["home", "catalog", "product", "favorites", "quiz", "brands", "news", "returns", "about", "delivery", "contacts"];

const state = {
  view: "home",
  petFilter: "all",
  typeFilter: "all",
  search: "",
  cart: loadJSON("zoodomik-cart", []),
  favorites: loadJSON("zoodomik-favs", []),
  city: loadJSON("zoodomik-city", "Москва"),
  productId: null,
  qty: 1,
  quiz: { step: 0, pet: null, age: null, type: null },
};

const els = {
  nav: document.getElementById("nav"),
  burger: document.getElementById("burger"),
  headerSearch: document.getElementById("headerSearch"),
  headerSearchInput: document.getElementById("headerSearchInput"),
  searchBar: document.getElementById("searchBar"),
  searchInput: document.getElementById("searchInput"),
  catalogCount: document.getElementById("catalogCount"),
  catalogGrid: document.getElementById("catalogGrid"),
  catalogEmpty: document.getElementById("catalogEmpty"),
  petFilters: document.getElementById("petFilters"),
  hitsGrid: document.getElementById("hitsGrid"),
  categoryGrid: document.getElementById("categoryGrid"),
  brandRow: document.getElementById("brandRow"),
  brandGrid: document.getElementById("brandGrid"),
  newsList: document.getElementById("newsList"),
  productDetail: document.getElementById("productDetail"),
  backToCatalog: document.getElementById("backToCatalog"),
  favToggle: document.getElementById("favToggle"),
  favCount: document.getElementById("favCount"),
  favGrid: document.getElementById("favGrid"),
  favEmpty: document.getElementById("favEmpty"),
  favPageCount: document.getElementById("favPageCount"),
  cartToggle: document.getElementById("cartToggle"),
  cartClose: document.getElementById("cartClose"),
  cart: document.getElementById("cart"),
  cartBody: document.getElementById("cartBody"),
  cartFoot: document.getElementById("cartFoot"),
  cartCount: document.getElementById("cartCount"),
  cartTotal: document.getElementById("cartTotal"),
  checkoutBtn: document.getElementById("checkoutBtn"),
  overlay: document.getElementById("overlay"),
  cityToggle: document.getElementById("cityToggle"),
  cityLabel: document.getElementById("cityLabel"),
  cityModal: document.getElementById("cityModal"),
  cityClose: document.getElementById("cityClose"),
  cityList: document.getElementById("cityList"),
  accountToggle: document.getElementById("accountToggle"),
  accountModal: document.getElementById("accountModal"),
  accountClose: document.getElementById("accountClose"),
  accountForm: document.getElementById("accountForm"),
  callbackToggle: document.getElementById("callbackToggle"),
  callbackModal: document.getElementById("callbackModal"),
  callbackClose: document.getElementById("callbackClose"),
  callbackForm: document.getElementById("callbackForm"),
  orderModal: document.getElementById("orderModal"),
  orderClose: document.getElementById("orderClose"),
  orderForm: document.getElementById("orderForm"),
  orderSummary: document.getElementById("orderSummary"),
  deliveryOptions: document.getElementById("deliveryOptions"),
  paymentOptions: document.getElementById("paymentOptions"),
  checkoutTotal: document.getElementById("checkoutTotal"),
  orderSubmitBtn: document.getElementById("orderSubmitBtn"),
  orderPayHint: document.getElementById("orderPayHint"),
  addressField: document.getElementById("addressField"),
  cartBreakdown: document.getElementById("cartBreakdown"),
  successModal: document.getElementById("successModal"),
  successClose: document.getElementById("successClose"),
  successBody: document.getElementById("successBody"),
  successDone: document.getElementById("successDone"),
  payModal: document.getElementById("payModal"),
  payClose: document.getElementById("payClose"),
  payForm: document.getElementById("payForm"),
  payAmount: document.getElementById("payAmount"),
  payCardFields: document.getElementById("payCardFields"),
  paySbpNote: document.getElementById("paySbpNote"),
  payCancel: document.getElementById("payCancel"),
  paySubmit: document.getElementById("paySubmit"),
  cookieBar: document.getElementById("cookieBar"),
  cookieAccept: document.getElementById("cookieAccept"),
  quizBox: document.getElementById("quizBox"),
  quizResults: document.getElementById("quizResults"),
  contactForm: document.getElementById("contactForm"),
  formNote: document.getElementById("formNote"),
  toast: document.getElementById("toast"),
};

const checkoutState = {
  delivery: "courier",
  payment: "online",
};

let pendingOrder = null;

function normalizePhone(raw) {
  const digits = String(raw || "").replace(/\D/g, "");
  if (digits.length === 11 && (digits[0] === "7" || digits[0] === "8")) return `+7${digits.slice(1)}`;
  if (digits.length === 10) return `+7${digits}`;
  return "";
}

function luhnOk(raw) {
  const s = String(raw || "").replace(/\D/g, "");
  if (s.length < 16 || s.length > 19) return false;
  let sum = 0;
  let alt = false;
  for (let i = s.length - 1; i >= 0; i -= 1) {
    let n = Number(s[i]);
    if (alt) {
      n *= 2;
      if (n > 9) n -= 9;
    }
    sum += n;
    alt = !alt;
  }
  return sum % 10 === 0;
}

function expiryOk(raw) {
  const m = String(raw || "").trim().match(/^(\d{2})\s*\/\s*(\d{2})$/);
  if (!m) return false;
  const month = Number(m[1]);
  const year = 2000 + Number(m[2]);
  if (month < 1 || month > 12) return false;
  const now = new Date();
  if (year < now.getFullYear()) return false;
  if (year === now.getFullYear() && month < now.getMonth() + 1) return false;
  return true;
}

function loadJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function saveJSON(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function formatPrice(n) {
  return new Intl.NumberFormat("ru-RU").format(n).replace(/\s/g, "\u00a0") + "\u00a0₽";
}

const IMG_FALLBACK =
  "data:image/svg+xml," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="600" viewBox="0 0 600 600"><rect fill="#2a2a2a" width="600" height="600"/><text x="50%" y="50%" text-anchor="middle" dy=".3em" fill="#9a9a9a" font-family="sans-serif" font-size="28">ЗооДомик</text></svg>`
  );

function imgTag(src, alt = "", attrs = "") {
  const safe = String(alt).replace(/"/g, "&quot;");
  return `<img src="${src}" alt="${safe}" referrerpolicy="no-referrer" ${attrs} onerror="this.onerror=null;this.src='${IMG_FALLBACK}'" />`;
}

function showToast(text) {
  els.toast.textContent = text;
  els.toast.hidden = false;
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => {
    els.toast.hidden = true;
  }, 2000);
}

function cartQty() {
  return state.cart.reduce((s, i) => s + i.qty, 0);
}

function cartSum() {
  return state.cart.reduce((s, i) => {
    const p = PRODUCTS.find((x) => x.id === i.id);
    if (!p) return s;
    return s + productPrice(p, i.variantId) * i.qty;
  }, 0);
}

function orderTotals(deliveryId = checkoutState.delivery) {
  const goods = cartSum();
  const ship = deliveryFee(deliveryId, goods);
  return { goods, ship, total: goods + ship };
}

function cartKey(id, variantId) {
  return `${id}::${variantId || "default"}`;
}

function isFav(id) {
  return state.favorites.includes(id);
}

function setView(view, { push = true } = {}) {
  state.view = view;
  document.querySelectorAll("[data-view]").forEach((node) => {
    node.hidden = node.dataset.view !== view;
  });
  document.querySelectorAll("[data-nav]").forEach((link) => {
    const active =
      link.dataset.nav === view ||
      (view === "product" && link.dataset.nav === "catalog");
    link.classList.toggle("is-active", active);
  });
  closeMenu();
  window.scrollTo({ top: 0, behavior: "smooth" });

  if (push) {
    const hash =
      view === "product" && state.productId
        ? `#product/${state.productId}`
        : view === "home"
          ? "#home"
          : `#${view}`;
    history.pushState({ view, productId: state.productId }, "", hash);
  }

  if (view === "catalog") {
    els.searchInput.value = state.search;
    els.headerSearchInput.value = state.search;
    renderCatalog();
  }
  if (view === "product") renderProduct();
  if (view === "favorites") renderFavoritesPage();
  if (view === "quiz") renderQuiz();
  if (view === "brands") renderBrands();
  if (view === "news") renderNews();
  if (view === "contacts") renderStoresMap();
}

function storesMapSrc(focusId) {
  const focus = STORES.find((s) => s.id === focusId) || STORES[0];
  const pts = STORES.map((s) => `${s.lon},${s.lat},pm2rdm`).join("~");
  const ll = `${focus.lon},${focus.lat}`;
  const z = focusId ? 14 : 11;
  return `https://yandex.ru/map-widget/v1/?ll=${encodeURIComponent(ll)}&z=${z}&l=map&pt=${encodeURIComponent(pts)}`;
}

function renderStoresMap(focusId) {
  const list = document.getElementById("storesList");
  const map = document.getElementById("storesMap");
  if (!list || !map) return;

  list.innerHTML = STORES.map(
    (s) => `
    <li>
      <button type="button" class="stores__item${s.id === (focusId || "lesnaya") ? " is-active" : ""}" data-store="${s.id}">
        <strong>${s.title}</strong>
        <span>${s.address}</span>
        <span class="stores__hours">${s.hours}</span>
      </button>
      <a
        class="stores__route"
        href="https://yandex.ru/maps/?rtext=~${s.lat}%2C${s.lon}&rtt=auto"
        target="_blank"
        rel="noopener noreferrer"
      >Маршрут</a>
    </li>`
  ).join("");

  map.src = storesMapSrc(focusId || "lesnaya");
}

function productCard(product) {
  const variant = getVariant(product);
  const badge = product.badge ? `<span class="product__badge">${product.badge}</span>` : "";
  const favActive = isFav(product.id) ? "is-active" : "";
  const variants = productVariants(product);
  const gallery = productGallery(product, variant);
  const weightBtns = variants
    .map(
      (v) =>
        `<button type="button" class="product__weight${v.id === variant.id ? " is-active" : ""}" data-variant="${product.id}" data-variant-id="${v.id}">${v.label}</button>`
    )
    .join("");
  const brandLine = [product.brand, PET_LABEL[product.pet]].filter(Boolean).join(" · ");
  const rating = product.rating
    ? `<p class="product__rating" aria-label="Оценка ${product.rating} из 5">${"★".repeat(product.rating)}<span>${product.rating}.0</span></p>`
    : "";
  const photosHint =
    gallery.length > 1
      ? `<span class="product__photos-hint">${gallery.length} слайдов</span>`
      : "";

  return `
    <article class="product" data-id="${product.id}" data-open="${product.id}" role="link" tabindex="0" aria-label="Открыть ${product.name}">
      <div class="product__body" data-tilt data-tilt-max="9">
        <div class="product__stage">
          <header class="product__top">
            <p class="product__brand">${brandLine}</p>
            <button class="product__fav ${favActive}" type="button" data-fav="${product.id}" aria-label="В избранное">♡</button>
          </header>
          <h3 class="product__title">${product.name}</h3>
          ${rating}
          <p class="product__desc">${product.desc}</p>
          <div class="product__media">
            ${badge}
            ${photosHint}
            ${imgTag(variant.image, product.name, 'loading="lazy" width="600" height="600" data-product-image')}
          </div>
        </div>
        <footer class="product__bar">
          <p class="product__price" data-product-price>${formatPrice(variant.price)}</p>
          <div class="product__weights" role="group" aria-label="Фасовка">${weightBtns}</div>
          <button class="btn btn--red btn--sm product__buy" type="button" data-add="${product.id}">В корзину</button>
        </footer>
      </div>
    </article>
  `;
}

function applyProductVariant(productId, variantId) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;
  product.selectedVariant = variantId;
  const variant = getVariant(product);
  document.querySelectorAll(`.product[data-id="${productId}"]`).forEach((card) => {
    card.querySelectorAll("[data-variant-id]").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.variantId === variantId);
    });
    const price = card.querySelector("[data-product-price]");
    const img = card.querySelector("[data-product-image]");
    if (price) price.textContent = formatPrice(variant.price);
    if (img && variant.image) img.src = variant.image;
  });
  if (state.view === "product" && state.productId === productId) renderProduct();
}

function filteredProducts() {
  const q = state.search.trim().toLowerCase();
  return PRODUCTS.filter((p) => {
    const petOk = state.petFilter === "all" || p.pet === state.petFilter;
    const typeOk = state.typeFilter === "all" || p.type === state.typeFilter;
    const searchOk =
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.desc.toLowerCase().includes(q) ||
      (p.brand || "").toLowerCase().includes(q) ||
      (PET_LABEL[p.pet] || "").toLowerCase().includes(q) ||
      (TYPE_LABEL[p.type] || "").toLowerCase().includes(q);
    return petOk && typeOk && searchOk;
  });
}

function renderCategories() {
  els.categoryGrid.innerHTML = CATEGORIES.map((c, i) => {
    const size = i < 2 ? "category--wide" : "category--tall";
    return `
    <button class="category ${size}" data-filter="${c.id}" type="button" data-tilt data-tilt-max="${i < 2 ? 10 : 12}">
      <span class="category__media">
        <img src="${c.image}" alt="${c.name}" loading="lazy" decoding="async" />
      </span>
      <span class="category__label"><strong>${c.name}</strong><em>${c.hint}</em></span>
    </button>`;
  }).join("");
}

function renderPetFilters() {
  els.petFilters.innerHTML =
    `<button class="filter is-active" data-filter="all" type="button">Все</button>` +
    CATEGORIES.map(
      (c) => `<button class="filter" data-filter="${c.id}" type="button">${c.name}</button>`
    ).join("");
}

function renderHits() {
  els.hitsGrid.innerHTML = PRODUCTS.filter((p) => p.hit)
    .slice(0, 9)
    .map(productCard)
    .join("");
}

function renderOrbit() {
  /* orbit stage removed — kept as no-op for older calls */
}

let carouselIndex = 0;
let carouselItems = [];
let carouselBusy = false;

function carouselCardHtml(p) {
  const variant = getVariant(p);
  return `
    <article class="carousel3d__card" data-select-carousel="${p.id}" data-open="${p.id}">
      <div class="carousel3d__face" data-tilt data-tilt-max="10">
        ${imgTag(variant.image, p.name)}
        <div class="meta">
          <h3>${p.name}</h3>
          <p>${formatPrice(variant.price)}</p>
        </div>
      </div>
    </article>`;
}

function renderCarousel3D() {
  const wheel = document.getElementById("carouselWheel");
  if (!wheel) return;
  carouselItems = PRODUCTS.filter((p) => p.hit).slice(0, 7);
  const n = carouselItems.length;
  if (!n) {
    wheel.innerHTML = "";
    return;
  }
  // Three copies: scroll past the last into the next first, then jump
  // silently back into the middle copy — no visible rewind.
  wheel.innerHTML = [...carouselItems, ...carouselItems, ...carouselItems]
    .map(carouselCardHtml)
    .join("");
  carouselIndex = n + Math.min(1, Math.max(0, n - 1));
  requestAnimationFrame(() => updateCarousel(false));
}

window.addEventListener("resize", () => updateCarousel(false), { passive: true });

function settleCarouselLoop() {
  const n = carouselItems.length;
  if (!n) return;
  let shifted = false;
  while (carouselIndex >= 2 * n) {
    carouselIndex -= n;
    shifted = true;
  }
  while (carouselIndex < n) {
    carouselIndex += n;
    shifted = true;
  }
  if (shifted) updateCarousel(false);
}

function getCarouselX() {
  const wheel = document.getElementById("carouselWheel");
  if (!wheel) return 0;
  const raw = getComputedStyle(wheel).getPropertyValue("--carousel-x").trim();
  const n = parseFloat(raw);
  return Number.isFinite(n) ? n : 0;
}

function updateCarousel(animate = true) {
  const wheel = document.getElementById("carouselWheel");
  const stage = document.getElementById("carousel3d");
  if (!wheel || !stage || !carouselItems.length) return;
  const cards = [...wheel.querySelectorAll(".carousel3d__card")];
  if (!cards.length) return;
  carouselIndex = Math.max(0, Math.min(carouselIndex, cards.length - 1));
  cards.forEach((card, i) => {
    const delta = i - carouselIndex;
    card.classList.toggle("is-active", delta === 0);
    card.classList.toggle("is-near", Math.abs(delta) === 1);
    card.classList.toggle("is-near-left", delta === -1);
    card.classList.toggle("is-near-right", delta === 1);
    card.classList.toggle("is-far-left", delta < -1);
    card.classList.toggle("is-far-right", delta > 1);
  });
  const card = cards[carouselIndex];
  if (!card) return;

  const apply = () => {
    // Center the active card inside the carousel stage.
    const stageRect = stage.getBoundingClientRect();
    const cardRect = card.getBoundingClientRect();
    const prev = getCarouselX();
    const stageMid = stageRect.left + stageRect.width / 2;
    const cardMid = cardRect.left + cardRect.width / 2;
    const x = Math.round(prev + (stageMid - cardMid));
    if (!animate) wheel.style.transition = "none";
    wheel.style.setProperty("--carousel-x", `${x}px`);
    if (!animate) {
      wheel.getBoundingClientRect();
      wheel.style.transition = "";
    }
  };

  // Wait a frame so spread margins/layout settle before measuring.
  requestAnimationFrame(apply);
}

function runCarouselTransition(after) {
  const wheel = document.getElementById("carouselWheel");
  if (!wheel) {
    after();
    return;
  }
  const done = (e) => {
    if (e && e.target !== wheel) return;
    if (e && e.propertyName && e.propertyName !== "transform") return;
    clearTimeout(wheel._carouselSettle);
    wheel.removeEventListener("transitionend", done);
    after();
  };
  wheel.addEventListener("transitionend", done);
  clearTimeout(wheel._carouselSettle);
  wheel._carouselSettle = setTimeout(() => done({ target: wheel, propertyName: "transform" }), 700);
}


function renderBrandRow() {
  els.brandRow.innerHTML = BRANDS.slice(0, 4)
    .map((b) => `<button class="brand-card" type="button" data-brand="${b}" data-tilt data-tilt-max="16">${b}</button>`)
    .join("");
}

function starsHtml(rating, { empty = true } = {}) {
  const full = "★".repeat(rating);
  const rest = empty ? "☆".repeat(Math.max(0, 5 - rating)) : "";
  return `<span class="ya-stars" aria-label="${rating} из 5">${full}${rest}</span>`;
}

function renderReviews() {
  const grid = document.getElementById("reviewsGrid");
  const summary = document.getElementById("reviewsSummary");
  if (!grid || !summary) return;

  const total = REVIEWS.length;
  const avg = REVIEWS.reduce((sum, r) => sum + r.rating, 0) / total;
  const avgLabel = avg.toFixed(1).replace(".", ",");
  const counts = [5, 4, 3, 2, 1].map((star) => ({
    star,
    count: REVIEWS.filter((r) => r.rating === star).length,
  }));
  const maxCount = Math.max(...counts.map((c) => c.count), 1);

  summary.innerHTML = `
    <div class="ya-reviews__score">
      <p class="ya-reviews__avg">${avgLabel}</p>
      ${starsHtml(Math.round(avg), { empty: false })}
      <p class="ya-reviews__count">${total} отзывов</p>
    </div>
    <ul class="ya-reviews__bars">
      ${counts
        .map(
          (c) => `
        <li>
          <span>${c.star}</span>
          <span class="ya-reviews__bar"><i style="width:${(c.count / maxCount) * 100}%"></i></span>
          <span>${c.count}</span>
        </li>`
        )
        .join("")}
    </ul>
    <a class="ya-reviews__link" href="https://yandex.ru/maps/" target="_blank" rel="noopener noreferrer">Открыть в Яндекс Картах</a>
  `;

  grid.innerHTML = REVIEWS.map((r, idx) => {
    const initial = r.name.trim().charAt(0).toUpperCase();
    const reply = r.reply
      ? `<div class="ya-review__reply">
          <p class="ya-review__reply-head">Ответ ЗооДомик · ${r.reply.date}</p>
          <p class="ya-review__reply-text">${r.reply.text}</p>
        </div>`
      : "";
    return `
    <article class="ya-review">
      <div class="ya-review__head">
        <span class="ya-review__avatar" aria-hidden="true">${initial}</span>
        <div class="ya-review__who">
          <p class="ya-review__name">${r.name}</p>
          ${r.level ? `<p class="ya-review__level">${r.level}</p>` : ""}
        </div>
      </div>
      <div class="ya-review__rating">
        ${starsHtml(r.rating)}
        <time>${r.date}</time>
      </div>
      <p class="ya-review__text">${r.text}</p>
      ${reply}
      <div class="ya-review__actions">
        <span>Полезный отзыв?</span>
        <button type="button" class="ya-review__vote" data-useful="${idx}">Да ${r.useful}</button>
        <button type="button" class="ya-review__vote" data-useless="${idx}">Нет ${r.useless}</button>
      </div>
    </article>`;
  }).join("");
}

function renderBrands() {
  els.brandGrid.innerHTML = BRANDS.map(
    (b) => `<button class="brand-card" type="button" data-brand="${b}" data-tilt data-tilt-max="16">${b}</button>`
  ).join("");
}

function renderNews() {
  els.newsList.innerHTML = NEWS.map(
    (n) => `
    <article class="news-card" data-tilt data-tilt-max="8">
      <time>${n.date}</time>
      <h3>${n.title}</h3>
      <p>${n.text}</p>
    </article>`
  ).join("");
}

function renderCatalog() {
  const list = filteredProducts();
  els.catalogGrid.innerHTML = list.map(productCard).join("");
  els.catalogEmpty.hidden = list.length > 0;
  const pet = state.petFilter === "all" ? "Все товары" : PET_LABEL[state.petFilter];
  els.catalogCount.textContent = `${pet} · ${list.length}`;

  document.querySelectorAll(".filters .filter").forEach((btn) => {
    btn.classList.toggle("is-active", btn.dataset.filter === state.petFilter);
  });
  document.querySelectorAll(".type-filters .chip").forEach((btn) => {
    btn.classList.toggle("is-active", btn.dataset.type === state.typeFilter);
  });
}

function renderFavoritesPage() {
  const list = PRODUCTS.filter((p) => isFav(p.id));
  els.favGrid.innerHTML = list.map(productCard).join("");
  els.favEmpty.hidden = list.length > 0;
  els.favPageCount.textContent = list.length ? `${list.length} товар(ов)` : "Сохранённые товары";
  renderFavCount();
}

function renderFavCount() {
  const n = state.favorites.length;
  els.favCount.hidden = n === 0;
  els.favCount.textContent = String(n);
}

function productSlideHtml(product, slide) {
  const features = (product.features || []).slice(0, 5);
  const petLabel = product.pet === "cats" ? "кошек" : product.pet === "dogs" ? "собак" : "питомцев";
  const petSilhouette =
    product.pet === "cats"
      ? `<svg class="pack-slide__pet-svg" viewBox="0 0 64 64" aria-hidden="true"><path fill="currentColor" d="M12 18 4 6c4 2 10 8 12 14h32C50 14 56 8 60 6l-8 12c4 6 4 14 2 22-3 12-14 20-22 20s-19-8-22-20c-2-8-2-16 2-22zm14 16a3 3 0 1 0 0 6 3 3 0 0 0 0-6zm12 0a3 3 0 1 0 0 6 3 3 0 0 0 0-6zm-10 12c2 2 8 2 10 0"/></svg>`
      : `<svg class="pack-slide__pet-svg" viewBox="0 0 64 64" aria-hidden="true"><path fill="currentColor" d="M18 14c-6 0-10 8-8 14 1 3 3 5 5 7-4 4-7 10-7 16 0 8 10 13 24 13s24-5 24-13c0-6-3-12-7-16 2-2 4-4 5-7 2-6-2-14-8-14-4 0-7 2-10 5-3-3-6-5-10-5zm4 20a3 3 0 1 1 0 6 3 3 0 0 1 0-6zm16 0a3 3 0 1 1 0 6 3 3 0 0 1 0-6zM26 44c3 3 9 3 12 0"/></svg>`;
  const health =
    product.pet === "cats"
      ? [
          ["Пищеварение", "Мягкое усвоение"],
          ["Шерсть и кожа", "Блеск каждый день"],
          ["Вес", "Контроль формы"],
          ["Иммунитет", "Ежедневная поддержка"],
        ]
      : [
          ["Суставы", "Подвижность"],
          ["Сердце", "Тонус и энергия"],
          ["Пищеварение", "Стабильный стул"],
          ["Шерсть и кожа", "Здоровый блеск"],
        ];
  const avoid = ["Зерно", "Глютен", "Курица", "Кукуруза", "Соя", "ГМО", "Красители", "Консерванты"];
  const baseBits = [product.taste, ...(product.features || []).slice(0, 3)].filter(Boolean);

  if (slide === "benefits") {
    return `
      <div class="pack-slide pack-slide--benefits">
        <p class="pack-slide__eyebrow">${product.brand || "ЗооДомик"}</p>
        <h3>Преимущества корма</h3>
        <ul>${features.map((f) => `<li>${f}</li>`).join("")}</ul>
      </div>`;
  }
  if (slide === "health") {
    return `
      <div class="pack-slide pack-slide--health">
        <h3>Профилактика здоровья каждый день</h3>
        <div class="pack-slide__health">
          <div class="pack-slide__pet" aria-hidden="true">${petSilhouette}</div>
          <ul>${health.map(([t, d]) => `<li><strong>${t}</strong><span>${d}</span></li>`).join("")}</ul>
        </div>
      </div>`;
  }
  if (slide === "avoid") {
    return `
      <div class="pack-slide pack-slide--avoid">
        <h3>Мы не используем в кормах</h3>
        <ul>${avoid.map((item) => `<li><span aria-hidden="true">✕</span>${item}</li>`).join("")}</ul>
      </div>`;
  }
  return `
    <div class="pack-slide pack-slide--base">
      <h3>В основе корма</h3>
      <div class="pack-slide__ingredients" aria-hidden="true">
        ${baseBits
          .slice(0, 4)
          .map((bit, i) => `<span class="pack-slide__chip pack-slide__chip--${i % 4}">${bit}</span>`)
          .join("")}
      </div>
      <p class="pack-slide__taste">${product.taste || product.desc}</p>
      <p>${product.full}</p>
      <p class="pack-slide__note">Подобран для ${petLabel}${product.age ? ` · ${product.age.toLowerCase()}` : ""}</p>
    </div>`;
}

function galleryStageHtml(product, item) {
  if (item.type === "image") {
    return imgTag(item.src, product.name, 'width="900" height="900" data-product-image');
  }
  return `<div class="product-detail__slide" data-product-slide>${productSlideHtml(product, item.slide)}</div>`;
}

function galleryThumbHtml(product, item, i, active) {
  if (item.type === "image") {
    return `
      <button type="button" class="product-detail__thumb${active ? " is-active" : ""}" data-gallery-id="${item.id}" aria-label="${item.label}">
        ${imgTag(item.src, item.label, 'width="120" height="120" loading="lazy"')}
      </button>`;
  }
  const icons = {
    benefits: `<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="20" fill="currentColor" opacity=".22"/><circle cx="24" cy="24" r="13" fill="currentColor" opacity=".18"/><path fill="currentColor" d="M15.5 24.2 21 29.8 33 16.5l-2.4-2.3-9.4 10.4-3.4-3.6z"/></svg>`,
    health: `<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="20" fill="currentColor" opacity=".2"/><path fill="currentColor" d="M24 36.5S11 28.8 11 19.8A7.4 7.4 0 0 1 24 16a7.4 7.4 0 0 1 13 3.8c0 9-13 16.7-13 16.7z"/></svg>`,
    avoid: `<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="20" fill="currentColor" opacity=".18"/><path fill="currentColor" d="M24 10a14 14 0 1 0 0 28 14 14 0 0 0 0-28zm5.7 8.3 2 2L26 26l5.7 5.7-2 2L24 28l-5.7 5.7-2-2L22 26l-5.7-5.7 2-2L24 24z"/></svg>`,
    base: `<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="20" fill="currentColor" opacity=".2"/><path fill="currentColor" d="M24 9c-4 7-11 11-11 19a11 11 0 1 0 22 0c0-8-7-12-11-19zm0 14a5.5 5.5 0 0 1 5.5 5.5c0 4.2-5.5 10-5.5 10s-5.5-5.8-5.5-10A5.5 5.5 0 0 1 24 23z"/></svg>`,
  };
  const short = {
    benefits: "Плюсы",
    health: "Забота",
    avoid: "Чисто",
    base: "Вкус",
  };
  const key = item.slide || item.id;
  return `
    <button type="button" class="product-detail__thumb product-detail__thumb--slide product-detail__thumb--${key}${active ? " is-active" : ""}" data-gallery-id="${item.id}" aria-label="${item.label}">
      <span class="product-detail__thumb-ico">${icons[key] || icons.benefits}</span>
      <span class="product-detail__thumb-label">${short[key] || item.label}</span>
    </button>`;
}

function showGalleryItem(product, item) {
  const media = els.productDetail.querySelector(".product-detail__media");
  if (!media || !item) return;
  media.innerHTML = galleryStageHtml(product, item);
  els.productDetail.querySelectorAll(".product-detail__thumb").forEach((btn) => {
    btn.classList.toggle("is-active", btn.dataset.galleryId === item.id);
  });
}

function renderProduct() {
  const product = PRODUCTS.find((p) => p.id === state.productId);
  if (!product) {
    setView("catalog");
    return;
  }
  state.qty = 1;
  const variant = getVariant(product);
  const gallery = productGallery(product, variant);
  const active = gallery[0];
  const thumbs = gallery.map((item, i) => galleryThumbHtml(product, item, i, i === 0)).join("");
  const features = (product.features || [])
    .map((f) => `<li>${f}</li>`)
    .join("");
  const attrs = [
    variant.label && { label: "Фасовка", value: variant.label },
    product.age && { label: "Возраст", value: product.age },
    product.taste && { label: "Вкус", value: product.taste },
    product.brand && { label: "Бренд", value: product.brand },
  ].filter(Boolean);
  const attrsHtml = attrs
    .map(
      (a) => `
      <div class="product-detail__spec">
        <span>${a.label}</span>
        <strong>${a.value}</strong>
      </div>`
    )
    .join("");
  const favActive = isFav(product.id) ? "is-active" : "";
  const weightBtns = productVariants(product)
    .map(
      (v) =>
        `<button type="button" class="product__weight${v.id === variant.id ? " is-active" : ""}" data-variant="${product.id}" data-variant-id="${v.id}">${v.label}</button>`
    )
    .join("");

  els.productDetail.innerHTML = `
    <div class="product-detail__gallery">
      <div class="product-detail__media">
        ${galleryStageHtml(product, active)}
      </div>
      ${gallery.length > 1 ? `<div class="product-detail__thumbs" role="list">${thumbs}</div>` : ""}
    </div>
    <div class="product-detail__info">
      <span class="tag">${PET_LABEL[product.pet]} · ${TYPE_LABEL[product.type]}${product.brand ? ` · ${product.brand}` : ""}</span>
      <h1>${product.name}</h1>
      ${product.rating ? `<p class="product-detail__rating">${"★".repeat(product.rating)} <span>${product.rating}.0 · отзывы покупателей</span></p>` : ""}
      <p class="price product-detail__price" data-product-price>${formatPrice(variant.price)}</p>
      <p class="product-detail__lead">${product.desc}</p>
      <p class="product-detail__full">${product.full}</p>
      ${features ? `<ul class="product-detail__features">${features}</ul>` : ""}
      <div class="product-detail__label">Фасовка</div>
      <div class="product__weights" role="group" aria-label="Фасовка">${weightBtns}</div>
      ${attrsHtml ? `<div class="product-detail__specs">${attrsHtml}</div>` : ""}
      <div class="product-detail__actions">
        <div class="qty" aria-label="Количество">
          <button type="button" data-qty="-1" aria-label="Меньше">−</button>
          <span id="qtyValue">1</span>
          <button type="button" data-qty="1" aria-label="Больше">+</button>
        </div>
        <button class="btn btn--red" type="button" data-add-detail="${product.id}">В корзину</button>
        <button class="btn btn--line ${favActive}" type="button" data-fav="${product.id}">${isFav(product.id) ? "В избранном" : "В избранное"}</button>
      </div>
    </div>
  `;
}

function toggleFav(id) {
  if (isFav(id)) state.favorites = state.favorites.filter((x) => x !== id);
  else state.favorites.push(id);
  saveJSON("zoodomik-favs", state.favorites);
  renderFavCount();
  showToast(isFav(id) ? "Добавлено в избранное" : "Удалено из избранного");
  if (state.view === "favorites") renderFavoritesPage();
  if (state.view === "catalog") renderCatalog();
  if (state.view === "home") renderHits();
  if (state.view === "product") renderProduct();
  if (state.view === "quiz" && !els.quizResults.hidden) renderQuizResults();
}

function addToCart(id, qty = 1) {
  const product = PRODUCTS.find((p) => p.id === id);
  if (!product) return;
  const variantId = getVariant(product).id;
  const existing = state.cart.find((i) => i.id === id && i.variantId === variantId);
  if (existing) existing.qty += qty;
  else state.cart.push({ id, variantId, qty });
  saveJSON("zoodomik-cart", state.cart);
  renderCart();
  showToast("Добавлено в корзину");
}

function changeCartQty(id, delta, variantId) {
  const item = state.cart.find((i) => i.id === id && (i.variantId || "default") === (variantId || "default"));
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    state.cart = state.cart.filter((i) => !(i.id === id && (i.variantId || "default") === (variantId || "default")));
  }
  saveJSON("zoodomik-cart", state.cart);
  renderCart();
}

function renderCart() {
  const count = cartQty();
  const { goods, ship, total } = orderTotals("courier");
  els.cartCount.hidden = count === 0;
  els.cartCount.textContent = String(count);
  els.cartFoot.hidden = count === 0;
  els.cartTotal.textContent = formatPrice(total);
  if (els.cartBreakdown) {
    els.cartBreakdown.innerHTML = count
      ? `<div><span>Товары</span><strong>${formatPrice(goods)}</strong></div>
         <div><span>Доставка курьером</span><strong>${ship ? formatPrice(ship) : "бесплатно"}</strong></div>`
      : "";
  }

  if (!state.cart.length) {
    els.cartBody.innerHTML = `<p class="cart-empty">Корзина пуста.<br /><a href="#catalog" data-nav="catalog">Перейти в каталог</a></p>`;
    return;
  }

  els.cartBody.innerHTML = state.cart
    .map((item) => {
      const product = PRODUCTS.find((p) => p.id === item.id);
      if (!product) return "";
      const variant = getVariant(product, item.variantId);
      return `
        <div class="cart-item">
          ${imgTag(variant.image, product.name, 'width="56" height="56"')}
          <div>
            <h3>${product.name}</h3>
            <p>${variant.label} · ${formatPrice(variant.price)}</p>
            <div class="cart-item__controls">
              <button type="button" data-cart-qty="${product.id}" data-variant-id="${variant.id}" data-delta="-1">−</button>
              <span>${item.qty}</span>
              <button type="button" data-cart-qty="${product.id}" data-variant-id="${variant.id}" data-delta="1">+</button>
            </div>
          </div>
          <button class="cart-item__remove" type="button" data-remove="${product.id}" data-variant-id="${variant.id}" aria-label="Удалить">×</button>
        </div>`;
    })
    .join("");
}

function optionCards(list, name, selected) {
  return list
    .map(
      (opt) => `
      <label class="pay-option${opt.id === selected ? " is-active" : ""}">
        <input type="radio" name="${name}" value="${opt.id}" ${opt.id === selected ? "checked" : ""} />
        <span class="pay-option__title">${opt.title}</span>
        <span class="pay-option__hint">${opt.hint}</span>
      </label>`
    )
    .join("");
}

function refreshCheckoutUI() {
  const { goods, ship, total } = orderTotals(checkoutState.delivery);
  const pay = PAYMENT_OPTIONS.find((p) => p.id === checkoutState.payment);
  const isPickup = checkoutState.delivery === "pickup";
  if (els.addressField) {
    const input = els.addressField.querySelector("input");
    els.addressField.hidden = false;
    if (input) {
      input.required = true;
      input.placeholder = isPickup ? "Пункт выдачи или «Лесная, 12»" : "Улица, дом, квартира";
    }
  }
  if (els.checkoutTotal) {
    els.checkoutTotal.innerHTML = `
      <div><span>Товары</span><strong>${formatPrice(goods)}</strong></div>
      <div><span>Доставка</span><strong>${ship ? formatPrice(ship) : "0 ₽"}</strong></div>
      <div class="checkout-total__sum"><span>К оплате</span><strong>${formatPrice(total)}</strong></div>`;
  }
  if (els.orderSubmitBtn) {
    els.orderSubmitBtn.textContent = pay?.online ? `Оплатить ${formatPrice(total)}` : `Подтвердить · ${formatPrice(total)}`;
  }
  if (els.orderPayHint) {
    els.orderPayHint.textContent = pay?.online
      ? SITE.payment?.createUrl
        ? "Дальше откроется страница банка."
        : "Дальше — форма оплаты. Номер карты на сайте не сохраняется."
      : "Оплата при получении. Мы перезвоним и подтвердим заказ.";
  }
}

function renderCheckoutOptions() {
  if (els.deliveryOptions) {
    els.deliveryOptions.innerHTML = optionCards(DELIVERY_OPTIONS, "delivery", checkoutState.delivery);
  }
  if (els.paymentOptions) {
    els.paymentOptions.innerHTML = optionCards(PAYMENT_OPTIONS, "payment", checkoutState.payment);
  }
  refreshCheckoutUI();
}

function showOrderSuccess(order) {
  const paid =
    order.paymentStatus === "paid"
      ? "Оплачено онлайн"
      : order.paymentStatus === "pending_cod"
        ? "Оплата при получении"
        : order.paymentStatus;
  if (els.successBody) {
    els.successBody.innerHTML = `
      <p class="success-id">№ ${order.id}</p>
      <p class="success-status">${paid}</p>
      <ul class="success-meta">
        <li><span>Сумма</span><strong>${formatPrice(order.total)}</strong></li>
        <li><span>Доставка</span><strong>${deliveryLabel(order.delivery)}</strong></li>
        <li><span>Оплата</span><strong>${paymentLabel(order.payment)}</strong></li>
        <li><span>Город</span><strong>${order.city}</strong></li>
      </ul>
      <p class="success-note">Чек и статус отправим на ${order.email || "телефон"}. Вопросы — ${SITE.phonePretty}.</p>`;
  }
  openModal(els.successModal);
}

function openCart() {
  els.cart.classList.add("is-open");
  els.cart.setAttribute("aria-hidden", "false");
  els.overlay.hidden = false;
}

function closeCart() {
  els.cart.classList.remove("is-open");
  els.cart.setAttribute("aria-hidden", "true");
  if (
    els.cityModal.hidden &&
    els.accountModal.hidden &&
    els.callbackModal.hidden &&
    (!els.orderModal || els.orderModal.hidden) &&
    (!els.successModal || els.successModal.hidden) &&
    (!els.payModal || els.payModal.hidden)
  ) {
    els.overlay.hidden = true;
  }
}

function openModal(modal) {
  closeCart();
  modal.hidden = false;
  els.overlay.hidden = false;
}

function closeModals() {
  els.cityModal.hidden = true;
  els.accountModal.hidden = true;
  els.callbackModal.hidden = true;
  if (els.orderModal) els.orderModal.hidden = true;
  if (els.successModal) els.successModal.hidden = true;
  if (els.payModal) els.payModal.hidden = true;
  if (!els.cart.classList.contains("is-open")) els.overlay.hidden = true;
}

function closeMenu() {
  els.nav.classList.remove("is-open");
  els.burger.classList.remove("is-open");
  els.burger.setAttribute("aria-expanded", "false");
}

function renderCities() {
  els.cityList.innerHTML = CITIES.map(
    (c) =>
      `<button type="button" data-city="${c}" class="${c === state.city ? "is-active" : ""}">${c}</button>`
  ).join("");
  els.cityLabel.textContent = state.city;
}

function renderQuiz() {
  const { step, pet, age, type } = state.quiz;
  if (step >= 3) {
    renderQuizResults();
    return;
  }

  els.quizResults.hidden = true;
  const steps = [
    {
      title: "Кто ваш питомец?",
      key: "pet",
      options: CATEGORIES.filter((c) => ["dogs", "cats", "rodents", "birds", "fish"].includes(c.id)).map((c) => ({
        value: c.id,
        label: c.name,
      })),
    },
    {
      title: "Возраст питомца?",
      key: "age",
      options: [
        { value: "young", label: "Щенок / котёнок / молодой" },
        { value: "adult", label: "Взрослый" },
        { value: "any", label: "Не важно" },
      ],
    },
    {
      title: "Что ищете?",
      key: "type",
      options: [
        { value: "food", label: "Корм" },
        { value: "treat", label: "Лакомства" },
        { value: "accessory", label: "Аксессуары" },
        { value: "any", label: "Всё подряд" },
      ],
    },
  ];

  const current = steps[step];
  els.quizBox.innerHTML = `
    <div class="quiz-step">
      <div class="quiz-progress">Шаг ${step + 1} из 3</div>
      <h3>${current.title}</h3>
      <div class="quiz-options">
        ${current.options
          .map(
            (o) =>
              `<button type="button" data-quiz-key="${current.key}" data-quiz-value="${o.value}">${o.label}</button>`
          )
          .join("")}
      </div>
      ${step > 0 ? `<button class="btn btn--line btn--sm" style="margin-top:16px" type="button" data-quiz-back>Назад</button>` : ""}
    </div>
  `;
  void pet;
  void age;
  void type;
}

function renderQuizResults() {
  const { pet, age, type } = state.quiz;
  let list = PRODUCTS.filter((p) => !pet || p.pet === pet);
  if (type && type !== "any") list = list.filter((p) => p.type === type);
  if (age === "young") list = list.filter((p) => !p.age || /котён|щенк|молод|Все/i.test(p.age));
  if (age === "adult") list = list.filter((p) => !p.age || /Взросл|Все/i.test(p.age));
  if (!list.length) list = PRODUCTS.filter((p) => p.pet === pet).slice(0, 3);

  els.quizBox.innerHTML = `
    <div class="quiz-step">
      <div class="quiz-progress">Готово</div>
      <h3>Подобрали ${list.length} вариант(ов)</h3>
      <button class="btn btn--line btn--sm" type="button" data-quiz-reset>Пройти ещё раз</button>
    </div>
  `;
  els.quizResults.hidden = false;
  els.quizResults.innerHTML = list.map(productCard).join("");
}

function applySearch(value) {
  state.search = value;
  state.petFilter = "all";
  state.typeFilter = "all";
  setView("catalog");
}

function parseHash() {
  const raw = location.hash.replace(/^#/, "") || "home";
  const [view, productId] = raw.split("/");
  if (view === "product" && productId) {
    state.productId = productId;
    setView("product", { push: false });
    return;
  }
  if (VIEWS.includes(view)) {
    state.productId = null;
    setView(view, { push: false });
    return;
  }
  setView("home", { push: false });
}

/* Events */
document.addEventListener("click", (e) => {
  const scrollBtn = e.target.closest("[data-scroll]");
  if (scrollBtn) {
    e.preventDefault();
    const id = scrollBtn.dataset.scroll;
    if (state.view !== "home") setView("home");
    requestAnimationFrame(() => {
      const target = document.getElementById(id);
      if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
    return;
  }

  const nav = e.target.closest("[data-nav]");
  if (nav) {
    e.preventDefault();
    state.productId = null;
    closeCart();
    closeModals();
    setView(nav.dataset.nav);
    return;
  }

  const fav = e.target.closest("[data-fav]");
  if (fav) {
    e.preventDefault();
    e.stopPropagation();
    toggleFav(fav.dataset.fav);
    return;
  }

  const variantBtn = e.target.closest("[data-variant]");
  if (variantBtn) {
    e.preventDefault();
    e.stopPropagation();
    applyProductVariant(variantBtn.dataset.variant, variantBtn.dataset.variantId);
    return;
  }

  const add = e.target.closest("[data-add]");
  if (add) {
    e.preventDefault();
    addToCart(add.dataset.add);
    return;
  }

  const addDetail = e.target.closest("[data-add-detail]");
  if (addDetail) {
    addToCart(addDetail.dataset.addDetail, state.qty);
    return;
  }

  const qtyBtn = e.target.closest("[data-qty]");
  if (qtyBtn) {
    state.qty = Math.max(1, state.qty + Number(qtyBtn.dataset.qty));
    const label = document.getElementById("qtyValue");
    if (label) label.textContent = String(state.qty);
    return;
  }

  const cartQtyBtn = e.target.closest("[data-cart-qty]");
  if (cartQtyBtn) {
    changeCartQty(cartQtyBtn.dataset.cartQty, Number(cartQtyBtn.dataset.delta), cartQtyBtn.dataset.variantId);
    return;
  }

  const remove = e.target.closest("[data-remove]");
  if (remove) {
    const vid = remove.dataset.variantId || "default";
    state.cart = state.cart.filter(
      (i) => !(i.id === remove.dataset.remove && (i.variantId || "default") === vid)
    );
    saveJSON("zoodomik-cart", state.cart);
    renderCart();
    return;
  }

  const category = e.target.closest(".category[data-filter]");
  if (category) {
    state.petFilter = category.dataset.filter;
    state.typeFilter = "all";
    state.search = "";
    els.searchInput.value = "";
    els.headerSearchInput.value = "";
    setView("catalog");
    return;
  }

  const filter = e.target.closest(".filters .filter");
  if (filter) {
    state.petFilter = filter.dataset.filter;
    renderCatalog();
    return;
  }

  const chip = e.target.closest(".type-filters .chip");
  if (chip) {
    state.typeFilter = chip.dataset.type;
    renderCatalog();
    return;
  }

  const brand = e.target.closest("[data-brand]");
  if (brand) {
    state.search = brand.dataset.brand;
    state.petFilter = "all";
    state.typeFilter = "all";
    setView("catalog");
    return;
  }

  const city = e.target.closest("[data-city]");
  if (city) {
    state.city = city.dataset.city;
    saveJSON("zoodomik-city", state.city);
    renderCities();
    closeModals();
    showToast(`Город: ${state.city}`);
    return;
  }

  const quizOpt = e.target.closest("[data-quiz-key]");
  if (quizOpt) {
    state.quiz[quizOpt.dataset.quizKey] = quizOpt.dataset.quizValue;
    state.quiz.step += 1;
    renderQuiz();
    return;
  }

  if (e.target.closest("[data-quiz-back]")) {
    state.quiz.step = Math.max(0, state.quiz.step - 1);
    renderQuiz();
    return;
  }

  if (e.target.closest("[data-quiz-reset]")) {
    state.quiz = { step: 0, pet: null, age: null, type: null };
    renderQuiz();
    return;
  }

  const open = e.target.closest("[data-open]");
  if (open) {
    state.productId = open.dataset.open;
    setView("product");
  }
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeCart();
    closeModals();
    closeMenu();
    return;
  }
  if (e.key !== "Enter" && e.key !== " ") return;
  const card = e.target.closest?.(".product[data-open]");
  if (!card || e.target !== card) return;
  e.preventDefault();
  state.productId = card.dataset.open;
  setView("product");
});

els.burger.addEventListener("click", () => {
  const open = !els.nav.classList.contains("is-open");
  els.nav.classList.toggle("is-open", open);
  els.burger.classList.toggle("is-open", open);
  els.burger.setAttribute("aria-expanded", String(open));
});

els.headerSearch.addEventListener("submit", (e) => {
  e.preventDefault();
  applySearch(els.headerSearchInput.value);
});

els.searchBar.addEventListener("submit", (e) => {
  e.preventDefault();
  state.search = els.searchInput.value;
  renderCatalog();
});

els.searchInput.addEventListener("input", () => {
  state.search = els.searchInput.value;
  if (state.view === "catalog") renderCatalog();
});

els.cartToggle.addEventListener("click", openCart);
els.cartClose.addEventListener("click", closeCart);
els.overlay.addEventListener("click", () => {
  closeCart();
  closeModals();
});

els.favToggle.addEventListener("click", () => setView("favorites"));

document.getElementById("storesList")?.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-store]");
  if (!btn) return;
  renderStoresMap(btn.dataset.store);
});

document.getElementById("reviewsGrid")?.addEventListener("click", (e) => {
  const useful = e.target.closest("[data-useful]");
  const useless = e.target.closest("[data-useless]");
  const btn = useful || useless;
  if (!btn) return;
  const idx = Number(btn.dataset.useful ?? btn.dataset.useless);
  const review = REVIEWS[idx];
  if (!review) return;
  if (useful) {
    review.useful += 1;
    btn.classList.add("is-active");
  } else {
    review.useless += 1;
    btn.classList.add("is-active");
  }
  btn.textContent = useful ? `Да ${review.useful}` : `Нет ${review.useless}`;
});

els.productDetail?.addEventListener("click", (e) => {
  const thumb = e.target.closest("[data-gallery-id]");
  if (!thumb) return;
  const product = PRODUCTS.find((p) => p.id === state.productId);
  if (!product) return;
  const variant = getVariant(product);
  const item = productGallery(product, variant).find((g) => g.id === thumb.dataset.galleryId);
  if (!item) return;
  showGalleryItem(product, item);
});

els.cityToggle.addEventListener("click", () => openModal(els.cityModal));
els.cityClose.addEventListener("click", closeModals);
els.accountToggle.addEventListener("click", () => {
  const orders = loadOrders().slice(0, 5);
  let box = document.getElementById("accountOrders");
  if (!box && els.accountForm) {
    box = document.createElement("div");
    box.id = "accountOrders";
    box.className = "account-orders";
    els.accountForm.after(box);
  }
  if (box) {
    box.innerHTML = orders.length
      ? `<h3>Ваши заказы</h3><ul>${orders
          .map(
            (o) =>
              `<li><strong>${o.id}</strong> · ${formatPrice(o.total)} · ${
                o.paymentStatus === "paid" ? "оплачен" : o.paymentStatus === "pending_cod" ? "при получении" : o.paymentStatus
              }</li>`
          )
          .join("")}</ul>`
      : `<p class="form-hint">Пока нет заказов — самое время выбрать корм.</p>`;
  }
  openModal(els.accountModal);
});
els.accountClose.addEventListener("click", closeModals);
els.callbackToggle.addEventListener("click", () => openModal(els.callbackModal));
els.callbackClose.addEventListener("click", closeModals);

els.accountForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const fd = new FormData(els.accountForm);
  const login = String(fd.get("login") || "").trim();
  saveJSON("zoodomik-account", { login, at: Date.now() });
  closeModals();
  showToast(`С возвращением · ${login}`);
});

els.callbackForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const fd = new FormData(els.callbackForm);
  const phone = normalizePhone(fd.get("phone"));
  if (!phone) {
    showToast("Укажите телефон в формате +7…");
    return;
  }
  const btn = els.callbackForm.querySelector('[type="submit"]');
  if (btn) btn.disabled = true;
  try {
    await submitLead("callback", {
      name: String(fd.get("name") || "").trim(),
      phone,
      city: state.city,
    });
    closeModals();
    els.callbackForm.reset();
    showToast("Заявка принята · перезвоним");
  } catch {
    showToast("Не удалось отправить. Позвоните " + SITE.phonePretty);
  } finally {
    if (btn) btn.disabled = false;
  }
});

els.checkoutBtn.addEventListener("click", () => {
  if (!state.cart.length) return;
  const lines = state.cart
    .map((item) => {
      const product = PRODUCTS.find((p) => p.id === item.id);
      if (!product) return null;
      const variant = getVariant(product, item.variantId);
      return `${product.name} · ${variant.label} × ${item.qty} — ${formatPrice(variant.price * item.qty)}`;
    })
    .filter(Boolean);
  if (els.orderSummary) {
    els.orderSummary.innerHTML = `<ul>${lines.map((l) => `<li>${l}</li>`).join("")}</ul>
      <p class="order-summary__note">Город доставки: <strong>${state.city}</strong></p>`;
  }
  renderCheckoutOptions();
  closeCart();
  openModal(els.orderModal);
});

els.orderClose?.addEventListener("click", closeModals);
els.successClose?.addEventListener("click", closeModals);
els.successDone?.addEventListener("click", () => {
  closeModals();
  setView("home");
});

els.orderForm?.addEventListener("change", (e) => {
  const t = e.target;
  if (!(t instanceof HTMLInputElement)) return;
  if (t.name === "delivery") {
    checkoutState.delivery = t.value;
    els.deliveryOptions?.querySelectorAll(".pay-option").forEach((el) => {
      el.classList.toggle("is-active", el.querySelector("input")?.value === t.value);
    });
    refreshCheckoutUI();
  }
  if (t.name === "payment") {
    checkoutState.payment = t.value;
    els.paymentOptions?.querySelectorAll(".pay-option").forEach((el) => {
      el.classList.toggle("is-active", el.querySelector("input")?.value === t.value);
    });
    refreshCheckoutUI();
  }
});

function openPaySheet(order) {
  pendingOrder = order;
  if (els.orderModal) els.orderModal.hidden = true;
  const sbp = order.payment === "sbp";
  if (els.payAmount) els.payAmount.textContent = `${order.id} · к оплате ${formatPrice(order.total)}`;
  if (els.payCardFields) els.payCardFields.hidden = sbp;
  if (els.paySbpNote) els.paySbpNote.hidden = !sbp;
  if (els.paySubmit) els.paySubmit.textContent = sbp ? "Я подтвердил перевод" : `Оплатить ${formatPrice(order.total)}`;
  els.payForm?.reset();
  openModal(els.payModal);
}

function returnToOrder() {
  if (els.payModal) els.payModal.hidden = true;
  pendingOrder = null;
  if (els.orderModal) {
    els.orderModal.hidden = false;
    els.overlay.hidden = false;
  }
  refreshCheckoutUI();
}

async function completeOrder(order, payResult) {
  if (payResult?.via === "redirect") return;
  if (payResult) {
    order.paymentStatus = "paid";
    order.paymentId = payResult.paymentId;
    order.paidAt = payResult.paidAt;
  }
  saveOrder(order);
  await submitLead("order", order);
  state.cart = [];
  saveJSON("zoodomik-cart", state.cart);
  renderCart();
  els.orderForm?.reset();
  els.payForm?.reset();
  checkoutState.delivery = "courier";
  checkoutState.payment = "online";
  pendingOrder = null;
  if (els.orderModal) els.orderModal.hidden = true;
  if (els.payModal) els.payModal.hidden = true;
  showOrderSuccess(order);
  showToast(order.paymentStatus === "paid" ? "Оплата прошла · заказ принят" : "Заказ принят");
}

els.orderForm?.addEventListener("submit", async (e) => {
  e.preventDefault();
  if (!state.cart.length) return;
  const fd = new FormData(els.orderForm);
  const phone = normalizePhone(fd.get("phone"));
  const address = String(fd.get("address") || "").trim();
  if (!phone) {
    showToast("Укажите телефон в формате +7…");
    return;
  }
  if (address.length < 4) {
    showToast("Укажите адрес доставки или пункт выдачи");
    return;
  }
  const delivery = String(fd.get("delivery") || checkoutState.delivery);
  const payment = String(fd.get("payment") || checkoutState.payment);
  checkoutState.delivery = delivery;
  checkoutState.payment = payment;
  const { goods, ship, total } = orderTotals(delivery);
  const payOpt = PAYMENT_OPTIONS.find((p) => p.id === payment);
  const btn = els.orderSubmitBtn || els.orderForm.querySelector('[type="submit"]');
  if (btn) {
    btn.disabled = true;
    btn.textContent = payOpt?.online ? "Оплата…" : "Оформляем…";
  }

  const items = state.cart.map((item) => {
    const product = PRODUCTS.find((p) => p.id === item.id);
    const variant = product ? getVariant(product, item.variantId) : null;
    return {
      id: item.id,
      name: product?.name,
      variant: variant?.label,
      qty: item.qty,
      price: variant?.price,
      lineTotal: (variant?.price || 0) * item.qty,
    };
  });

  const order = {
    id: makeOrderId(),
    name: String(fd.get("name") || "").trim(),
    phone,
    email: String(fd.get("email") || "").trim(),
    address,
    comment: String(fd.get("comment") || "").trim(),
    city: state.city,
    delivery,
    payment,
    goods,
    shipping: ship,
    total,
    items,
    paymentStatus: payOpt?.online ? "processing" : "pending_cod",
    createdAt: new Date().toISOString(),
  };

  try {
    if (payOpt?.online && !SITE.payment?.createUrl) {
      openPaySheet(order);
      return;
    }
    const pay = payOpt?.online ? await startOnlinePayment(order) : null;
    await completeOrder(order, pay);
  } catch {
    showToast("Не удалось оформить. Позвоните " + SITE.phonePretty);
    refreshCheckoutUI();
  } finally {
    if (btn) btn.disabled = false;
  }
});

els.payClose?.addEventListener("click", returnToOrder);
els.payCancel?.addEventListener("click", returnToOrder);

els.payForm?.addEventListener("input", (e) => {
  const t = e.target;
  if (!(t instanceof HTMLInputElement)) return;
  if (t.name === "pan") {
    const digits = t.value.replace(/\D/g, "").slice(0, 19);
    t.value = digits.replace(/(\d{4})(?=\d)/g, "$1 ").trim();
  }
  if (t.name === "exp") {
    const digits = t.value.replace(/\D/g, "").slice(0, 4);
    t.value = digits.length > 2 ? `${digits.slice(0, 2)}/${digits.slice(2)}` : digits;
  }
  if (t.name === "cvc") t.value = t.value.replace(/\D/g, "").slice(0, 4);
});

els.payForm?.addEventListener("submit", async (e) => {
  e.preventDefault();
  const order = pendingOrder;
  if (!order) return;
  if (order.payment !== "sbp") {
    const fd = new FormData(els.payForm);
    if (!luhnOk(fd.get("pan"))) {
      showToast("Проверьте номер карты");
      return;
    }
    if (!expiryOk(fd.get("exp"))) {
      showToast("Проверьте срок действия карты");
      return;
    }
    const cvc = String(fd.get("cvc") || "").replace(/\D/g, "");
    if (cvc.length < 3) {
      showToast("Проверьте CVC");
      return;
    }
  }
  if (els.paySubmit) {
    els.paySubmit.disabled = true;
    els.paySubmit.textContent = "Проводим оплату…";
  }
  try {
    const pay = await startOnlinePayment(order);
    await completeOrder(order, pay);
  } catch {
    updateOrder(order.id, { paymentStatus: "failed" });
    showToast("Оплата не прошла. Позвоните " + SITE.phonePretty);
  } finally {
    if (els.paySubmit) els.paySubmit.disabled = false;
  }
});

els.backToCatalog.addEventListener("click", () => {
  state.productId = null;
  setView("catalog");
});

els.contactForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const fd = new FormData(els.contactForm);
  const phone = normalizePhone(fd.get("phone"));
  if (!phone) {
    showToast("Укажите телефон в формате +7…");
    return;
  }
  const btn = els.contactForm.querySelector('[type="submit"]');
  if (btn) btn.disabled = true;
  try {
    await submitLead("contact", {
      name: String(fd.get("name") || "").trim(),
      phone,
      message: String(fd.get("message") || "").trim(),
      city: state.city,
    });
    els.formNote.hidden = false;
    els.contactForm.reset();
    showToast("Сообщение отправлено");
  } catch {
    showToast("Не удалось отправить. Напишите на " + SITE.email);
  } finally {
    if (btn) btn.disabled = false;
  }
});

els.cookieAccept.addEventListener("click", () => {
  localStorage.setItem("zoodomik-cookies", "1");
  els.cookieBar.hidden = true;
});

window.addEventListener("popstate", parseHash);

renderCategories();
renderPetFilters();
renderHits();
renderBrandRow();
renderReviews();
renderOrbit();
renderCarousel3D();
renderCart();
renderFavCount();
renderCities();
parseHash();

// Возврат с платёжки: ?paid=ZD-XXXX
(() => {
  const paidId = new URLSearchParams(location.search).get("paid");
  if (!paidId) return;
  const order = updateOrder(paidId, {
    paymentStatus: "paid",
    paidAt: new Date().toISOString(),
  });
  history.replaceState({}, "", location.pathname + location.hash);
  if (order) showOrderSuccess(order);
})();

function stepCarousel(dir) {
  if (!carouselItems.length || carouselBusy) return;
  carouselBusy = true;
  carouselIndex += dir;
  updateCarousel(true);
  runCarouselTransition(() => {
    settleCarouselLoop();
    carouselBusy = false;
  });
}

document.getElementById("carouselWheel")?.addEventListener("click", (e) => {
  const card = e.target.closest(".carousel3d__card[data-select-carousel]");
  if (!card || carouselBusy) return;
  const cards = [...document.querySelectorAll("#carouselWheel .carousel3d__card")];
  const idx = cards.indexOf(card);
  if (idx < 0 || idx === carouselIndex) return;
  e.preventDefault();
  e.stopPropagation();
  carouselBusy = true;
  carouselIndex = idx;
  updateCarousel(true);
  runCarouselTransition(() => {
    settleCarouselLoop();
    carouselBusy = false;
  });
}, true);

document.getElementById("stagePrev")?.addEventListener("click", () => {
  stepCarousel(-1);
});

document.getElementById("stageNext")?.addEventListener("click", () => {
  stepCarousel(1);
});

const carousel = document.getElementById("carousel3d");
let carouselPaused = false;
if (carousel) {
  let startX = 0;
  carousel.addEventListener("pointerdown", (e) => {
    startX = e.clientX;
  });
  carousel.addEventListener("pointerup", (e) => {
    const dx = e.clientX - startX;
    if (Math.abs(dx) < 40) return;
    stepCarousel(dx < 0 ? 1 : -1);
  });
  carousel.addEventListener("pointerenter", () => {
    carouselPaused = true;
  });
  carousel.addEventListener("pointerleave", () => {
    carouselPaused = false;
  });
}

setInterval(() => {
  if (!carouselItems.length || carouselPaused || document.hidden) return;
  stepCarousel(1);
}, 10000);

/* --- 3D scenes: hero parallax + pointer tilt --- */
(function initDepth3d() {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce) return;

  const hero = document.getElementById("hero3d");
  if (hero) {
    let hx = 0;
    let hy = 0;
    let tx = 0;
    let ty = 0;
    let raf = 0;

    const paintHero = () => {
      raf = 0;
      hx += (tx - hx) * 0.12;
      hy += (ty - hy) * 0.12;
      hero.style.setProperty("--hx", hx.toFixed(4));
      hero.style.setProperty("--hy", hy.toFixed(4));
      if (Math.abs(tx - hx) > 0.001 || Math.abs(ty - hy) > 0.001) {
        raf = requestAnimationFrame(paintHero);
      }
    };

    hero.addEventListener("pointermove", (e) => {
      const r = hero.getBoundingClientRect();
      tx = ((e.clientX - r.left) / r.width - 0.5) * 2;
      ty = ((e.clientY - r.top) / r.height - 0.5) * 2;
      if (!raf) raf = requestAnimationFrame(paintHero);
    });

    hero.addEventListener("pointerleave", () => {
      tx = 0;
      ty = 0;
      if (!raf) raf = requestAnimationFrame(paintHero);
    });
  }

  const tiltMax = (el) => Number(el.getAttribute("data-tilt-max") || 12);

  document.addEventListener("pointermove", (e) => {
    if (e.target.closest(".product__fav, .btn, [data-add], .product__weight")) return;
    const card = e.target.closest("[data-tilt]");
    if (!card || card.closest(".drawer, .modal")) return;
    const r = card.getBoundingClientRect();
    if (!r.width || !r.height) return;
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    if (x < 0 || x > 1 || y < 0 || y > 1) return;
    const max = tiltMax(card);
    const rx = (0.5 - y) * max;
    const ry = (x - 0.5) * max;
    const lift = card.classList.contains("category") ? 28 : 16;
    card.style.setProperty("--tilt-x", `${rx.toFixed(2)}deg`);
    card.style.setProperty("--tilt-y", `${ry.toFixed(2)}deg`);
    card.style.setProperty("--tilt-z", `${lift}px`);
    card.classList.add("is-tilting");
    if (card.classList.contains("carousel3d__face")) {
      card.style.setProperty("--tilt-z", "24px");
    }
  });

  document.addEventListener("pointerleave", (e) => {
    const card = e.target.closest?.("[data-tilt]");
    if (!card) return;
    card.classList.remove("is-tilting");
    card.style.setProperty("--tilt-x", "0deg");
    card.style.setProperty("--tilt-y", "0deg");
    card.style.setProperty("--tilt-z", "0px");
  }, true);

  document.addEventListener(
    "pointerout",
    (e) => {
      const card = e.target.closest?.("[data-tilt]");
      if (!card) return;
      if (e.relatedTarget && card.contains(e.relatedTarget)) return;
      card.classList.remove("is-tilting");
      card.style.setProperty("--tilt-x", "0deg");
      card.style.setProperty("--tilt-y", "0deg");
      card.style.setProperty("--tilt-z", "0px");
    },
    true
  );

  // Scroll parallax for shelf sections
  const shelves = document.querySelectorAll(".category-grid, .benefit-3d, .brand-row");
  const onScroll = () => {
    const mid = window.innerHeight * 0.55;
    shelves.forEach((shelf) => {
      const r = shelf.getBoundingClientRect();
      const t = (mid - (r.top + r.height / 2)) / window.innerHeight;
      shelf.style.setProperty("--scroll-tilt", `${(t * 6).toFixed(2)}deg`);
    });
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
})();

if (!localStorage.getItem("zoodomik-cookies")) {
  els.cookieBar.hidden = false;
}
