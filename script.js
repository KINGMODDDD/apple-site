(() => {
  const PRODUCTS = {
    "iphone-16-pro": {
      eyebrow: "iPhone",
      title: "iPhone 16 Pro",
      desc: "Корпус из титана Grade 5, чип A18 Pro и профессиональная система камер 48 МП Fusion с 5-кратным оптическим зумом.",
      specs: [
        "Дисплей 6,3″ или 6,9″ Super Retina XDR, 120 Гц",
        "Чип A18 Pro (3-нм техпроцесс)",
        "Съёмка видео 4K 120 fps Dolby Vision",
        "До 33 часов воспроизведения видео",
      ],
      finishes: ["Титановый песок", "Натуральный титан", "Белый титан", "Чёрный титан"],
      price: 119990,
    },
    "iphone-16": {
      eyebrow: "iPhone",
      title: "iPhone 16",
      desc: "Чип A18, кнопка управления камерой и двойная 48 МП система камер в ярком алюминиевом корпусе.",
      specs: [
        "Дисплей 6,1″ или 6,7″ Super Retina XDR",
        "Чип A18 с поддержкой Apple Intelligence",
        "Новая вертикальная камера с макросъёмкой",
        "Защита Ceramic Shield нового поколения",
      ],
      finishes: ["Ультрамарин", "Бирюзовый", "Розовый", "Белый", "Чёрный"],
      price: 89990,
    },
    "macbook-air": {
      eyebrow: "Mac",
      title: "MacBook Air M3",
      desc: "Сверхтонкий бесшумный ноутбук с дисплеем Liquid Retina и автономностью до 18 часов.",
      specs: [
        "Дисплей 13,6″ или 15,3″ Liquid Retina",
        "Чип Apple M3 с 8-ядерным CPU",
        "До 18 часов работы без подзарядки",
        "Толщина всего 11,3 мм",
      ],
      finishes: ["Тёмная ночь", "Сияющая звезда", "Серый космос", "Серебристый"],
      price: 129990,
    },
    "watch-10": {
      eyebrow: "Watch",
      title: "Apple Watch Series 10",
      desc: "Самые тонкие и с самым большим дисплеем Apple Watch. Мгновенная зарядка и датчики здоровья.",
      specs: [
        "Широкоугольный OLED-дисплей LTPO3",
        "Толщина корпуса 9,7 мм",
        "Уведомления о пульсе, ЭКГ и сне",
        "Зарядка до 80% за 30 минут",
      ],
      finishes: ["Чёрный оникс", "Розовое золото", "Серебристый"],
      price: 44990,
    },
    "airpods-pro": {
      eyebrow: "AirPods",
      title: "AirPods Pro 2",
      desc: "Активное шумоподавление нового уровня, адаптивный звук и персонализированное пространственное аудио.",
      specs: [
        "Чип Apple H2",
        "Активное шумоподавление до 2× эффективнее",
        "Футляр MagSafe с разъёмом USB-C",
        "До 30 часов прослушивания с футляром",
      ],
      finishes: ["Белый"],
      price: 26990,
    },
    "ipad-pro": {
      eyebrow: "iPad",
      title: "iPad Pro",
      desc: "Двухслойный дисплей Ultra Retina XDR и чип M4 в самом тонком устройстве Apple.",
      specs: [
        "11″ или 13″ Ultra Retina XDR (тандем OLED)",
        "Чип Apple M4",
        "Толщина от 5,1 мм",
        "Поддержка Apple Pencil Pro",
      ],
      finishes: ["Чёрный космос", "Серебристый"],
      price: 109990,
    },
    "vision-pro": {
      eyebrow: "Vision",
      title: "Apple Vision Pro",
      desc: "Пространственный компьютер, объединяющий цифровой контент и физический мир.",
      specs: [
        "Два micro-OLED дисплея 23 млн пикселей",
        "Управление глазами, руками и голосом",
        "Чипы M2 и R1",
        "Пространственный звук",
      ],
      finishes: ["Серебристый"],
      price: 349990,
    },
    "trade-in": {
      eyebrow: "Trade In",
      title: "Обмен устройств",
      desc: "Сдайте свой старый iPhone, iPad или Mac и получите мгновенную скидку на новое устройство.",
      specs: [
        "Оценка стоимости за 2 минуты онлайн",
        "Скидка до 65 000 ₽ на iPhone 16 Pro",
        "Безопасное удаление данных перед передачей",
        "Бесплатная доставка нового устройства",
      ],
      finishes: ["Сертификат Trade In"],
      price: 0,
    },
    magsafe: {
      eyebrow: "Аксессуары",
      title: "Зарядное устройство MagSafe",
      desc: "Идеальное магнитное выравнивание и быстрая беспроводная зарядка мощностью до 25 Вт.",
      specs: [
        "Мощность до 25 Вт с адаптером 30 Вт",
        "Совместимость с Qi2 и Qi",
        "Кабель в плетёной оплётке 1 м",
      ],
      finishes: ["Серебристый"],
      price: 5990,
    },
  };

  const fmt = (n) => (n === 0 ? "Бесплатная оценка" : `${new Intl.NumberFormat("ru-RU").format(n)} ₽`);
  const bag = [];

  // Search toggle & live filter
  const searchToggle = document.getElementById("searchToggle");
  const searchPanel = document.getElementById("searchPanel");
  const searchInput = document.getElementById("searchInput");
  const searchResults = document.getElementById("searchResults");

  const defaultLinks = [
    { label: "iPhone 16 Pro", href: "#iphone-pro" },
    { label: "iPhone 16", href: "#iphone-16" },
    { label: "MacBook Air M3", href: "#mac" },
    { label: "Apple Watch Series 10", href: "#watch" },
    { label: "AirPods Pro 2", href: "#airpods" },
    { label: "iPad Pro", href: "#ipad" },
    { label: "Vision Pro", href: "#vision" },
    { label: "Trade In", href: "#trade-in" },
    { label: "MagSafe", href: "#accessories" },
  ];

  const renderSearch = (query = "") => {
    if (!searchResults) return;
    const q = query.trim().toLowerCase();
    const list = q
      ? defaultLinks.filter((i) => i.label.toLowerCase().includes(q))
      : defaultLinks.slice(0, 4);
    searchResults.innerHTML =
      `<span class="search-hint">${q ? "Результаты" : "Популярные запросы"}</span>` +
      (list.length
        ? list.map((i) => `<a href="${i.href}">${i.label}</a>`).join("")
        : `<span class="search-hint">Ничего не найдено</span>`);
    searchResults.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => {
        searchPanel.hidden = true;
        searchToggle?.setAttribute("aria-expanded", "false");
      });
    });
  };

  searchToggle?.addEventListener("click", () => {
    const opening = searchPanel.hidden;
    searchPanel.hidden = !opening;
    searchToggle.setAttribute("aria-expanded", String(opening));
    if (opening) {
      mobileNav.hidden = true;
      menuToggle?.setAttribute("aria-expanded", "false");
      renderSearch(searchInput?.value || "");
      searchInput?.focus();
    }
  });

  searchInput?.addEventListener("input", () => renderSearch(searchInput.value));

  // Mobile Menu
  const menuToggle = document.getElementById("menuToggle");
  const mobileNav = document.getElementById("mobileNav");

  menuToggle?.addEventListener("click", () => {
    const opening = mobileNav.hidden;
    mobileNav.hidden = !opening;
    menuToggle.setAttribute("aria-expanded", String(opening));
    if (opening && searchPanel) {
      searchPanel.hidden = true;
      searchToggle?.setAttribute("aria-expanded", "false");
    }
  });

  mobileNav?.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => {
      mobileNav.hidden = true;
      menuToggle?.setAttribute("aria-expanded", "false");
    });
  });

  // Product Modal
  const productModal = document.getElementById("productModal");
  const modalClose = document.getElementById("modalClose");
  const modalEyebrow = document.getElementById("modalEyebrow");
  const modalTitle = document.getElementById("modalTitle");
  const modalDesc = document.getElementById("modalDesc");
  const modalSpecs = document.getElementById("modalSpecs");
  const modalSwatches = document.getElementById("modalSwatches");
  const modalPrice = document.getElementById("modalPrice");
  const modalAddBtn = document.getElementById("modalAddBtn");

  let activeProduct = null;
  let activeFinish = "";

  const openProduct = (key) => {
    const item = PRODUCTS[key];
    if (!item || !productModal) return;
    activeProduct = item;
    activeFinish = item.finishes[0];

    modalEyebrow.textContent = item.eyebrow;
    modalTitle.textContent = item.title;
    modalDesc.textContent = item.desc;
    modalSpecs.innerHTML = item.specs.map((s) => `<li>${s}</li>`).join("");
    modalSwatches.innerHTML = item.finishes
      .map(
        (f, i) =>
          `<button type="button" class="m-swatch ${i === 0 ? "is-active" : ""}" data-f="${f}">${f}</button>`
      )
      .join("");
    modalSwatches.querySelectorAll(".m-swatch").forEach((b) => {
      b.addEventListener("click", () => {
        activeFinish = b.dataset.f;
        modalSwatches.querySelectorAll(".m-swatch").forEach((x) => x.classList.toggle("is-active", x === b));
      });
    });

    modalPrice.textContent = fmt(item.price);
    modalAddBtn.hidden = item.price === 0;
    productModal.hidden = false;
    productModal.setAttribute("aria-hidden", "false");
    modalClose?.focus();
  };

  const closeProduct = () => {
    if (!productModal) return;
    productModal.hidden = true;
    productModal.setAttribute("aria-hidden", "true");
  };

  document.querySelectorAll("[data-open-product]").forEach((btn) => {
    btn.addEventListener("click", () => openProduct(btn.dataset.openProduct));
  });

  document.querySelectorAll("[data-buy-product]").forEach((btn) => {
    btn.addEventListener("click", () => openProduct(btn.dataset.buyProduct));
  });

  modalClose?.addEventListener("click", closeProduct);
  productModal?.addEventListener("click", (e) => {
    if (e.target === productModal) closeProduct();
  });

  // Bag Modal
  const bagModal = document.getElementById("bagModal");
  const bagToggle = document.getElementById("bagToggle");
  const bagClose = document.getElementById("bagClose");
  const bagBadge = document.getElementById("bagBadge");
  const bagList = document.getElementById("bagList");
  const bagSummary = document.getElementById("bagSummary");
  const bagTotal = document.getElementById("bagTotal");
  const bagCheckout = document.getElementById("bagCheckout");

  const renderBag = () => {
    if (bag.length === 0) {
      bagBadge.hidden = true;
      bagList.innerHTML = `<p class="bag-empty">Ваша корзина пуста.</p>`;
      bagSummary.hidden = true;
      return;
    }

    bagBadge.hidden = false;
    bagBadge.textContent = String(bag.length);
    let total = 0;

    bagList.innerHTML = bag
      .map((item, idx) => {
        total += item.price;
        return `
          <div class="bag-row">
            <div>
              <strong>${item.title}</strong>
              <span>${item.finish}</span>
            </div>
            <div class="bag-row__right">
              <strong>${fmt(item.price)}</strong>
              <button type="button" class="bag-del" data-del="${idx}">Удалить</button>
            </div>
          </div>
        `;
      })
      .join("");

    bagTotal.textContent = fmt(total);
    bagSummary.hidden = false;

    bagList.querySelectorAll("[data-del]").forEach((btn) => {
      btn.addEventListener("click", () => {
        bag.splice(Number(btn.dataset.del), 1);
        renderBag();
      });
    });
  };

  modalAddBtn?.addEventListener("click", () => {
    if (!activeProduct) return;
    bag.push({ title: activeProduct.title, finish: activeFinish, price: activeProduct.price });
    renderBag();
    closeProduct();
    bagModal.hidden = false;
    bagModal.setAttribute("aria-hidden", "false");
    bagClose?.focus();
  });

  bagToggle?.addEventListener("click", () => {
    bagModal.hidden = false;
    bagModal.setAttribute("aria-hidden", "false");
    bagClose?.focus();
  });

  const closeBag = () => {
    bagModal.hidden = true;
    bagModal.setAttribute("aria-hidden", "true");
  };

  bagClose?.addEventListener("click", closeBag);
  bagModal?.addEventListener("click", (e) => {
    if (e.target === bagModal) closeBag();
  });

  bagCheckout?.addEventListener("click", () => {
    bag.length = 0;
    renderBag();
    bagList.innerHTML = `<p class="bag-empty">Демо-заказ оформлен! Спасибо.</p>`;
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeProduct();
      closeBag();
      if (searchPanel && !searchPanel.hidden) {
        searchPanel.hidden = true;
        searchToggle?.setAttribute("aria-expanded", "false");
      }
    }
  });
})();
