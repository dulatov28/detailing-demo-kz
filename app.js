(() => {
  const cfg = window.STUDIO_CONFIG;
  if (!cfg) return;

  const state = {
    carClassId: cfg.carClasses[0].id,
    selectedServices: new Set(
      cfg.services.filter((s) => s.defaultSelected).map((s) => s.id)
    ),
    portfolioFilter: "all",
    comparePercent: 50
  };

  const formatPrice = (n) =>
    `${Math.round(n / 5000) * 5000}`.replace(/\B(?=(\d{3})+(?!\d))/g, " ") + " ₸";

  const pluralDays = (n) => {
    if (n === 0) return "по запросу";
    const mod10 = n % 10;
    const mod100 = n % 100;
    if (mod10 === 1 && mod100 !== 11) return `${n} день`;
    if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return `${n} дня`;
    return `${n} дней`;
  };

  let toastTimer;
  const showToast = (message) => {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = message;
    el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.hidden = true;
    }, 4500);
  };

  document.title = `${cfg.brandName} — ${cfg.brandSub} ${cfg.cityPrepositional}`;

  document.querySelectorAll("[data-bind]").forEach((el) => {
    const key = el.getAttribute("data-bind");
    if (cfg[key]) el.textContent = cfg[key];
  });

  document.querySelectorAll("[data-bind-href]").forEach((el) => {
    const key = el.getAttribute("data-bind-href");
    if (cfg[key]) el.setAttribute("href", cfg[key]);
  });

  const tgBase = `https://t.me/${cfg.telegramUsername}`;
  const waBase = `https://wa.me/${cfg.whatsappNumber}`;
  const heroWa = document.getElementById("heroWhatsappBtn");
  const contactTg = document.getElementById("contactTelegramBtn");
  const contactWa = document.getElementById("contactWhatsappBtn");
  if (heroWa) heroWa.href = waBase;
  if (contactTg) contactTg.href = tgBase;
  if (contactWa) contactWa.href = waBase;

  const menuToggle = document.getElementById("menuToggle");
  const mobileNav = document.getElementById("mobileNav");
  if (menuToggle && mobileNav) {
    menuToggle.addEventListener("click", () => {
      const isOpen = !mobileNav.hidden;
      mobileNav.hidden = isOpen;
      menuToggle.setAttribute("aria-expanded", String(!isOpen));
    });
    mobileNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mobileNav.hidden = true;
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  const carClassGrid = document.getElementById("carClassGrid");
  const serviceList = document.getElementById("serviceList");
  const summaryPrice = document.getElementById("summaryPrice");
  const summaryDays = document.getElementById("summaryDays");
  const summaryCarClass = document.getElementById("summaryCarClass");
  const summaryItems = document.getElementById("summaryItems");

  const getCurrentClass = () =>
    cfg.carClasses.find((c) => c.id === state.carClassId) || cfg.carClasses[0];

  const getServicePrice = (service, multiplier) =>
    Math.round((service.basePrice * multiplier) / 5000) * 5000;

  const renderCalculator = () => {
    const currentClass = getCurrentClass();

    carClassGrid.innerHTML = cfg.carClasses
      .map(
        (c) => `
      <button
        type="button"
        class="car-class-btn ${c.id === state.carClassId ? "is-active" : ""}"
        role="radio"
        aria-checked="${c.id === state.carClassId}"
        data-class-id="${c.id}"
      >
        <span class="car-class-name">${c.name}</span>
        <span class="car-class-examples">${c.examples}</span>
      </button>
    `
      )
      .join("");

    serviceList.innerHTML = cfg.services
      .map((s) => {
        const isSelected = state.selectedServices.has(s.id);
        const price = getServicePrice(s, currentClass.multiplier);
        return `
        <div
          class="service-item ${isSelected ? "is-selected" : ""}"
          role="checkbox"
          tabindex="0"
          aria-checked="${isSelected}"
          data-service-id="${s.id}"
        >
          <span class="service-check" aria-hidden="true">
            ${
              isSelected
                ? '<svg width="13" height="13" viewBox="0 0 14 14" fill="none"><path d="M2.5 7.5L5.5 10.5L11.5 3.5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>'
                : ""
            }
          </span>
          <div>
            <div class="service-info-title">${s.name}</div>
            <div class="service-info-desc">${s.desc}</div>
          </div>
          <div class="service-price">от ${formatPrice(price)}</div>
        </div>
      `;
      })
      .join("");

    const chosen = cfg.services.filter((s) => state.selectedServices.has(s.id));
    let total = 0;
    let totalDays = 0;

    chosen.forEach((s) => {
      total += getServicePrice(s, currentClass.multiplier);
      totalDays += s.days;
    });

    const estimatedDays = chosen.length > 2 ? Math.max(2, totalDays - 1) : totalDays;

    summaryPrice.textContent = total > 0 ? `от ${formatPrice(total)}` : "0 ₸";
    summaryDays.textContent = pluralDays(estimatedDays);
    summaryCarClass.textContent = currentClass.name;

    if (chosen.length === 0) {
      summaryItems.innerHTML = `<li class="summary-empty">Выберите хотя бы одну услугу</li>`;
    } else {
      summaryItems.innerHTML = chosen
        .map(
          (s) => `
        <li>
          <span>${s.name}</span>
          <span>${formatPrice(getServicePrice(s, currentClass.multiplier))}</span>
        </li>
      `
        )
        .join("");
    }
  };

  carClassGrid.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-class-id]");
    if (!btn) return;
    state.carClassId = btn.dataset.classId;
    renderCalculator();
  });

  const toggleService = (id) => {
    if (id === "ppf-full" && !state.selectedServices.has("ppf-full")) {
      state.selectedServices.delete("ppf-front");
    }
    if (id === "ppf-front" && !state.selectedServices.has("ppf-front")) {
      state.selectedServices.delete("ppf-full");
    }

    if (state.selectedServices.has(id)) {
      state.selectedServices.delete(id);
    } else {
      state.selectedServices.add(id);
    }
    renderCalculator();
  };

  serviceList.addEventListener("click", (e) => {
    const item = e.target.closest("[data-service-id]");
    if (!item) return;
    toggleService(item.dataset.serviceId);
  });

  serviceList.addEventListener("keydown", (e) => {
    if (e.key !== " " && e.key !== "Enter") return;
    const item = e.target.closest("[data-service-id]");
    if (!item) return;
    e.preventDefault();
    toggleService(item.dataset.serviceId);
  });

  renderCalculator();

  const quoteForm = document.getElementById("quoteForm");
  const phoneInput = document.getElementById("phoneInput");
  const carModelInput = document.getElementById("carModelInput");

  quoteForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const contact = phoneInput.value.trim();
    const carModel = carModelInput.value.trim() || "Не указана";

    if (!contact) {
      phoneInput.classList.add("is-invalid");
      phoneInput.focus();
      showToast("Укажите телефон или Telegram, чтобы мы могли ответить.");
      return;
    }
    phoneInput.classList.remove("is-invalid");

    const currentClass = getCurrentClass();
    const chosen = cfg.services.filter((s) => state.selectedServices.has(s.id));
    const serviceNames = chosen.length
      ? chosen.map((s) => `- ${s.name}`).join("\n")
      : "- Нужна консультация";

    const messageText = [
      `Заявка с сайта ${cfg.brandName}`,
      `Класс: ${currentClass.name}`,
      `Авто: ${carModel}`,
      `Контакт: ${contact}`,
      `Услуги:\n${serviceNames}`,
      `Расчёт: ${summaryPrice.textContent}`
    ].join("\n");

    if (cfg.telegramBotToken && cfg.telegramChatId) {
      try {
        await fetch(`https://api.telegram.org/bot${cfg.telegramBotToken}/sendMessage`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            chat_id: cfg.telegramChatId,
            text: messageText
          })
        });
        showToast("Заявка отправлена. Свяжемся в ближайшее время.");
        quoteForm.reset();
        return;
      } catch {}
    }

    const encoded = encodeURIComponent(messageText);
    const waShareUrl = `https://wa.me/${cfg.whatsappNumber}?text=${encoded}`;
    showToast("Открываем WhatsApp с готовым текстом заявки.");
    window.open(waShareUrl, "_blank", "noopener");
    quoteForm.reset();
  });

  phoneInput.addEventListener("input", () => phoneInput.classList.remove("is-invalid"));

  const compareStage = document.getElementById("compareStage");
  const compareBeforeWrap = document.getElementById("compareBeforeWrap");
  const compareHandle = document.getElementById("compareHandle");

  const setCompare = (pct) => {
    const clamped = Math.max(5, Math.min(95, pct));
    state.comparePercent = clamped;
    compareBeforeWrap.style.clipPath = `inset(0 ${100 - clamped}% 0 0)`;
    compareHandle.style.left = `${clamped}%`;
    compareStage.setAttribute("aria-valuenow", String(Math.round(clamped)));
  };

  let dragging = false;
  const updateFromClientX = (clientX) => {
    const rect = compareStage.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setCompare(pct);
  };

  compareStage.addEventListener("pointerdown", (e) => {
    dragging = true;
    compareStage.setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
  });

  compareStage.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    updateFromClientX(e.clientX);
  });

  const stopDrag = () => {
    dragging = false;
  };
  compareStage.addEventListener("pointerup", stopDrag);
  compareStage.addEventListener("pointercancel", stopDrag);

  compareStage.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      setCompare(state.comparePercent - 5);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      setCompare(state.comparePercent + 5);
    }
  });

  setCompare(50);

  const packagesGrid = document.getElementById("packagesGrid");
  packagesGrid.innerHTML = cfg.packages
    .map(
      (p) => `
    <article class="package-card">
      <div>
        <div class="package-head">
          <h3>${p.name}</h3>
          <span class="package-duration">${p.duration}</span>
        </div>
        <p class="package-summary">${p.summary}</p>
        <ul class="package-features">
          ${p.features.map((f) => `<li>${f}</li>`).join("")}
        </ul>
      </div>
      <div class="package-foot">
        <div class="package-price">${p.priceFrom}</div>
        <button type="button" class="btn btn-outline btn-sm" data-package-id="${p.id}">
          Выбрать в калькуляторе
        </button>
      </div>
    </article>
  `
    )
    .join("");

  packagesGrid.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-package-id]");
    if (!btn) return;
    const pkg = cfg.packages.find((p) => p.id === btn.dataset.packageId);
    if (!pkg) return;

    state.selectedServices = new Set(pkg.selectServices);
    renderCalculator();
    document.getElementById("calculator").scrollIntoView({ behavior: "smooth" });
    showToast(`Пакет «${pkg.name}» добавлен в расчёт.`);
  });

  const portfolioGrid = document.getElementById("portfolioGrid");
  const portfolioFilters = document.getElementById("portfolioFilters");

  const renderPortfolio = () => {
    const items =
      state.portfolioFilter === "all"
        ? cfg.portfolio
        : cfg.portfolio.filter((item) => item.category === state.portfolioFilter);

    portfolioGrid.innerHTML = items
      .map(
        (item) => `
      <article class="portfolio-card">
        <div class="portfolio-media">
          <img src="${item.image}" alt="${item.title} — ${item.work}" loading="lazy">
        </div>
        <div class="portfolio-body">
          <div class="portfolio-top">
            <h3>${item.title}</h3>
            <span class="portfolio-duration">${item.duration}</span>
          </div>
          <p class="portfolio-work">${item.work}</p>
        </div>
      </article>
    `
      )
      .join("");
  };

  portfolioFilters.addEventListener("click", (e) => {
    const tab = e.target.closest("[data-filter]");
    if (!tab) return;
    state.portfolioFilter = tab.dataset.filter;
    portfolioFilters.querySelectorAll(".filter-tab").forEach((t) => {
      const active = t === tab;
      t.classList.toggle("is-active", active);
      t.setAttribute("aria-selected", String(active));
    });
    renderPortfolio();
  });

  renderPortfolio();

  const reviewsGrid = document.getElementById("reviewsGrid");
  reviewsGrid.innerHTML = cfg.reviews
    .map(
      (r) => `
    <article class="review-card">
      <p class="review-text">«${r.text}»</p>
      <div>
        <div class="review-author">${r.author}</div>
        <div class="review-car">${r.car}</div>
      </div>
    </article>
  `
    )
    .join("");
})();
