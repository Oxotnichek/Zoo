/* Каталог ЗооДомик — цены и фото с витрины */

export const PRODUCTS = [
  {
    id: "grandorf-salmon-mini",
    name: "Grandorf Fresh Adult Mini Salmon & Sweet Potato",
    desc: "Сухой корм для взрослых собак мелких пород, лосось и батат",
    full: "Полнорационный сухой корм Grandorf Fresh для взрослых собак мелких пород. В основе — свежий лосось и батат: мягкая текстура гранул удобна маленькой челюсти, а состав без лишней «химии» подходит для ежедневного кормления.",
    features: [
      "Свежий лосось как основной источник белка",
      "Батат вместо зерновых наполнителей",
      "Гранулы под размер мелких пород",
      "Подходит для ежедневного рациона взрослых собак",
    ],
    pet: "dogs",
    type: "food",
    brand: "Grandorf",
    badge: "Хит",
    age: "Для взрослых",
    taste: "Лосось",
    rating: 5,
    hit: true,
    selectedVariant: "3kg",
    variants: [
      {
        id: "1kg",
        label: "1 кг",
        price: 1710,
        image: "https://domikzoo.ru/storage/photo/resized/axy_866x866/a/f21vpo9xb98iwdt_387821ec.jpg.webp",
      },
      {
        id: "3kg",
        label: "3 кг",
        price: 3810,
        image: "https://domikzoo.ru/storage/photo/resized/axy_866x866/h/59ki5vjobnb7fe7_8eeb763a.png.webp",
      },
    ],
  },
  {
    id: "grandorf-white-fish",
    name: "Grandorf Medium & Maxi White Fish",
    desc: "Сухой корм для взрослых собак средних и крупных пород, белая рыба",
    full: "Grandorf Medium & Maxi на белой рыбе — рацион для взрослых собак средних и крупных пород. Высокое содержание белка помогает держать мышцы в тонусе, а состав без курицы удобен тем, у кого питомец чувствителен к привычным источникам белка.",
    features: [
      "Белая рыба как основной белок",
      "Рассчитан на средний и крупный размер",
      "Без курицы в составе",
      "Удобные фасовки 1 / 3 / 10 кг",
    ],
    pet: "dogs",
    type: "food",
    brand: "Grandorf",
    badge: "Хит",
    age: "Для взрослых",
    taste: "Рыба белая",
    rating: 5,
    hit: true,
    selectedVariant: "10kg",
    variants: [
      {
        id: "1kg",
        label: "1 кг",
        price: 1570,
        image: "https://domikzoo.ru/storage/photo/resized/axy_866x866/b/rwql3hlr4z6x55h_6784f656.jpg.webp",
      },
      {
        id: "3kg",
        label: "3 кг",
        price: 3710,
        image: "https://domikzoo.ru/storage/photo/resized/axy_866x866/h/dibo023x1jle5dc_82d98345.webp.webp",
      },
      {
        id: "10kg",
        label: "10 кг",
        price: 9560,
        image: "https://domikzoo.ru/storage/photo/resized/axy_866x866/f/epv028ywgmjjosv_9695bc3b.webp.webp",
      },
    ],
  },
  {
    id: "proplan-lamb",
    name: "PRO PLAN Lamb Sensitive Digestion",
    desc: "Сухой корм для взрослых собак средних пород с чувствительным пищеварением",
    full: "PRO PLAN Sensitive Digestion с ягнёнком — для взрослых собак средних пород, у которых желудок капризничает на обычном рационе. Высокое содержание ягнёнка и подобранные волокна помогают мягче переваривать корм и держать стул стабильнее.",
    features: [
      "Ягнёнок как основной источник белка",
      "Формула для чувствительного пищеварения",
      "Для взрослых собак средних пород",
      "Фасовка 7 кг — удобно на месяц",
    ],
    pet: "dogs",
    type: "food",
    brand: "Pro Plan",
    badge: "Хит",
    age: "Для взрослых",
    taste: "Ягнёнок",
    rating: 5,
    hit: true,
    selectedVariant: "7kg",
    variants: [
      {
        id: "7kg",
        label: "7 кг",
        price: 5870,
        image: "https://domikzoo.ru/storage/photo/resized/axy_866x866/c/o01j24r6oi4ou3d_f5a54422.webp.webp",
      },
    ],
  },
  {
    id: "rc-sterilised",
    name: "Royal Canin Sterilised 37",
    desc: "Сухой корм для взрослых стерилизованных кошек и кастрированных котов",
    full: "Royal Canin Sterilised 37 — рацион для стерилизованных кошек и кастрированных котов после операции, когда обмен веществ меняется. Состав помогает контролировать вес и поддерживать мочевыделительную систему при ежедневном кормлении.",
    features: [
      "Специально для стерилизованных животных",
      "Помогает контролировать вес",
      "Поддержка мочевыделительной системы",
      "Есть фасовки 4 кг и 10 кг",
    ],
    pet: "cats",
    type: "food",
    brand: "Royal Canin",
    badge: "Хит",
    age: "Для взрослых",
    taste: "Птица",
    rating: 5,
    hit: true,
    selectedVariant: "4kg",
    variants: [
      {
        id: "4kg",
        label: "4 кг",
        price: 5150,
        image: "https://domikzoo.ru/storage/photo/resized/axy_866x866/e/ajgh9p81l01pkp8_ed692eaf.jpg.webp",
      },
      {
        id: "10kg",
        label: "10 кг",
        price: 15540,
        image: "https://domikzoo.ru/storage/photo/resized/axy_866x866/d/b4rm6uu35y9w04g_f4fcd8ba.jpg.webp",
      },
    ],
  },
  {
    id: "rc-sensible",
    name: "Royal Canin Sensible 33",
    desc: "Сухой корм для взрослых кошек с чувствительным пищеварением",
    full: "Royal Canin Sensible 33 создан для взрослых кошек с чувствительным ЖКТ. Легкоусвояемые белки и подобранный баланс волокон помогают снизить риск расстройств и сделать ежедневное кормление спокойнее для питомца и хозяина.",
    features: [
      "Для кошек с чувствительным пищеварением",
      "Легкоусвояемые белки",
      "Подходит для ежедневного рациона",
      "Фасовка 4 кг",
    ],
    pet: "cats",
    type: "food",
    brand: "Royal Canin",
    badge: "Хит",
    age: "Для взрослых",
    taste: "Птица",
    rating: 5,
    hit: true,
    selectedVariant: "4kg",
    variants: [
      {
        id: "4kg",
        label: "4 кг",
        price: 6760,
        image: "https://domikzoo.ru/storage/photo/resized/axy_866x866/g/8rf0e0zpcjt3xuu_57e2791b.jpg.webp",
      },
    ],
  },
  {
    id: "almo-salmon",
    name: "Almo Nature Sterilised Salmon & Rice",
    desc: "Сухой корм для стерилизованных кошек, лосось и коричневый рис",
    full: "Almo Nature Sterilised с лососем и коричневым рисом — сухой корм для стерилизованных кошек. Рыбный белок хорошо воспринимается многими питомцами, а рис даёт мягкую углеводную основу без тяжёлых наполнителей.",
    features: [
      "Лосось в составе",
      "Коричневый рис",
      "Для стерилизованных кошек",
      "Компактная фасовка 2 кг",
    ],
    pet: "cats",
    type: "food",
    brand: "Almo Nature",
    badge: "Хит",
    age: "Для взрослых",
    taste: "Лосось, рис",
    rating: 5,
    hit: true,
    selectedVariant: "2kg",
    variants: [
      {
        id: "2kg",
        label: "2 кг",
        price: 1840,
        image: "https://domikzoo.ru/storage/photo/resized/axy_866x866/c/mopqlzavvjs5b10_f9794c6e.jpg.webp",
      },
    ],
  },
  {
    id: "almo-beef",
    name: "Almo Nature Sterilised Beef & Rice",
    desc: "Сухой корм для стерилизованных кошек, говядина и коричневый рис",
    full: "Almo Nature Sterilised Beef & Rice — вариант для стерилизованных кошек, которым ближе мясной вкус. Говядина плюс коричневый рис: сытный рацион в большой фасовке, если кормите несколько животных или не хотите заказывать часто.",
    features: [
      "Говядина в составе",
      "Для стерилизованных кошек",
      "Большая фасовка 12 кг",
      "Подходит для ежедневного кормления",
    ],
    pet: "cats",
    type: "food",
    brand: "Almo Nature",
    badge: "Хит",
    age: "Для взрослых",
    taste: "Говядина, рис",
    rating: 5,
    hit: true,
    selectedVariant: "12kg",
    variants: [
      {
        id: "12kg",
        label: "12 кг",
        price: 7840,
        image: "https://domikzoo.ru/storage/photo/resized/axy_866x866/h/a19175hqw4ag0yp_27a537bf.png.webp",
      },
    ],
  },
  {
    id: "taormina-lamb",
    name: "Taormina Lamb Alpine Meadow",
    desc: "Сухой корм для взрослых кошек, с ягненком",
    full: "Taormina Lamb Alpine Meadow — сухой корм для взрослых кошек с ягнёнком. Мягкий мясной вкус обычно хорошо заходит даже привередливым питомцам, а фасовка 2,5 кг удобна, чтобы сначала проверить, подойдёт ли рацион.",
    features: [
      "Ягнёнок в составе",
      "Для взрослых кошек",
      "Удобная фасовка 2,5 кг",
      "Подходит для ежедневного меню",
    ],
    pet: "cats",
    type: "food",
    brand: "Taormina",
    age: "Для взрослых",
    taste: "Ягнёнок",
    rating: 5,
    hit: true,
    selectedVariant: "2_5kg",
    variants: [
      {
        id: "2_5kg",
        label: "2,5 кг",
        price: 2050,
        image: "https://domikzoo.ru/storage/photo/resized/axy_866x866/i/z8sydee6wzacopb_4ef33e8a.png.webp",
      },
    ],
  },
  {
    id: "grandorf-chicken-shrimp",
    name: "Grandorf Chicken & Shrimp",
    desc: "Влажный корм для взрослых кошек, куриная грудка с креветками",
    full: "Влажный Grandorf с куриной грудкой и креветками — пауч для взрослых кошек, когда хочется разбавить сухой рацион. Мягкая текстура, понятный состав и удобный формат 70 г на один приём.",
    features: [
      "Курица и креветки",
      "Влажный рацион / дополнение к сухому",
      "Пауч 70 г",
      "Для взрослых кошек",
    ],
    pet: "cats",
    type: "food",
    brand: "Grandorf",
    badge: "Хит",
    age: "Для взрослых",
    taste: "Курица, креветка",
    rating: 5,
    hit: true,
    selectedVariant: "70g",
    variants: [
      {
        id: "70g",
        label: "70 г",
        price: 220,
        image: "https://domikzoo.ru/storage/photo/resized/axy_866x866/c/r5tzodpg0wvk1gz_50707262.webp.webp",
      },
    ],
  },
  {
    id: "rc-kitten-sauce",
    name: "Royal Canin Kitten в соусе",
    desc: "Влажный корм для котят до 12 месяцев, пауч",
    full: "Royal Canin Kitten в соусе — влажный корм для котят до года. Мягкие кусочки в соусе проще жевать растущему питомцу, а состав рассчитан на потребности активного роста в первые месяцы.",
    features: [
      "Для котят до 12 месяцев",
      "Кусочки в соусе",
      "Пауч 85 г",
      "Можно комбинировать с сухим Kitten",
    ],
    pet: "cats",
    type: "food",
    brand: "Royal Canin",
    badge: "Хит",
    age: "Для котят",
    taste: "Свинина",
    rating: 5,
    hit: true,
    selectedVariant: "85g",
    variants: [
      {
        id: "85g",
        label: "85 г",
        price: 130,
        image: "https://domikzoo.ru/storage/photo/resized/axy_866x866/g/w69z28guz1pkxr4_6885be5e.jpg.webp",
      },
    ],
  },
  {
    id: "proplan-cat-lamb",
    name: "PRO PLAN Adult Lamb в желе",
    desc: "Влажный корм для взрослых кошек, кусочки с ягненком",
    full: "PRO PLAN Adult Lamb в желе — влажный корм для взрослых кошек с кусочками ягнёнка. Удобный пауч на один приём: можно давать отдельно или смешивать с сухим рационом, если питомец любит «мокрую» текстуру.",
    features: [
      "Кусочки ягнёнка в желе",
      "Для взрослых кошек",
      "Пауч 85 г",
      "Удобно как дополнение к сухому корму",
    ],
    pet: "cats",
    type: "food",
    brand: "Pro Plan",
    badge: "Рекомендуем",
    age: "Для взрослых",
    taste: "Ягнёнок",
    rating: 5,
    hit: false,
    selectedVariant: "85g",
    variants: [
      {
        id: "85g",
        label: "85 г",
        price: 110,
        image: "https://domikzoo.ru/storage/photo/resized/xy_268x268/b/ail9ftmy6nrh23u_e2374de4.webp.webp",
      },
    ],
  },
  {
    id: "ball-rope",
    name: "Мяч с канатом",
    desc: "Игрушка для прогулок и активных игр",
    full: "Мяч с канатом для собак: резиновый мяч плюс хлопковый канат. Удобно брать на прогулку, перетягивать дома и выплёскивать энергию, когда питомцу скучно без игры.",
    features: [
      "Резиновый мяч и хлопковый канат",
      "Для прогулок и домашних игр",
      "Удобно грызть и перетягивать",
      "Подходит большинству средних собак",
    ],
    pet: "dogs",
    type: "accessory",
    brand: "ZooPlay",
    rating: 5,
    hit: true,
    selectedVariant: "std",
    variants: [
      {
        id: "std",
        label: "1 шт",
        price: 690,
        image: "https://images.unsplash.com/photo-1601758228041-f3b2795255f1?auto=format&fit=crop&w=900&q=80",
      },
    ],
  },
  {
    id: "cat-bowl",
    name: "Двойная миска",
    desc: "Керамика для корма и воды",
    full: "Двойная керамическая миска для кошек: одна чаша под корм, вторая под воду. Устойчивое основание меньше ездит по полу, а керамика проще моется и не держит запах.",
    features: [
      "Две чаши в одном основании",
      "Керамика, легко мыть",
      "Устойчиво стоит на полу",
      "Для ежедневного кормления",
    ],
    pet: "cats",
    type: "accessory",
    brand: "HomePet",
    badge: "Новинка",
    rating: 5,
    hit: true,
    selectedVariant: "std",
    variants: [
      {
        id: "std",
        label: "1 шт",
        price: 890,
        image: "https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?auto=format&fit=crop&w=900&q=80",
      },
    ],
  },
];

export function productVariants(product) {
  return product.variants && product.variants.length
    ? product.variants
    : [{ id: "default", label: product.weight || "1 шт", price: product.price, image: product.image }];
}

export function getVariant(product, variantId) {
  const list = productVariants(product);
  const id = variantId || product.selectedVariant || list[0].id;
  return list.find((v) => v.id === id) || list[0];
}

export function productPrice(product, variantId) {
  return getVariant(product, variantId).price;
}

export function productImage(product, variantId) {
  return getVariant(product, variantId).image || product.image;
}

export function productWeightLabel(product, variantId) {
  return getVariant(product, variantId).label;
}

export function productGallery(product, variant) {
  const pack = variant?.image || productImage(product);
  const items = [{ id: "pack", type: "image", src: pack, label: "Упаковка" }];

  // Other pack shots from variants (different weights) stay as real photos.
  productVariants(product).forEach((v, i) => {
    if (v.image && v.image !== pack && items.length < 2) {
      items.push({ id: `pack-${v.id || i}`, type: "image", src: v.image, label: v.label || "Фасовка" });
    }
  });

  if (product.type === "food") {
    items.push(
      { id: "benefits", type: "slide", slide: "benefits", label: "Преимущества" },
      { id: "health", type: "slide", slide: "health", label: "Здоровье" },
      { id: "avoid", type: "slide", slide: "avoid", label: "Без лишнего" },
      { id: "base", type: "slide", slide: "base", label: "В основе" }
    );
  } else {
    items.push(
      { id: "benefits", type: "slide", slide: "benefits", label: "Преимущества" },
      { id: "base", type: "slide", slide: "base", label: "Детали" }
    );
  }

  return items.slice(0, 6);
}
