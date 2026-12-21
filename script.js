function escapeHTML(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function makePropertyPlaceholder(label, zone, priceLabel, roomsText) {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500" width="800" height="500">
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#0D0E10"/>
          <stop offset="100%" stop-color="#181A1F"/>
        </linearGradient>
      </defs>
      <rect width="800" height="500" fill="url(#bg)"/>
      <circle cx="660" cy="110" r="130" fill="#DFB45A" fill-opacity="0.09"/>
      <circle cx="130" cy="420" r="160" fill="#DFB45A" fill-opacity="0.06"/>
      <!-- Isotipo arquitectónico NIDARA CO -->
      <path d="M400 95 L250 235 L250 385 L320 385 L320 265 L400 190 L480 265 L480 385 L550 385 L550 235 Z"
            fill="none" stroke="#DFB45A" stroke-width="8"/>
      <rect x="372" y="285" width="56" height="100" fill="#DFB45A" fill-opacity="0.22" stroke="#DFB45A" stroke-width="4"/>
      <!-- Etiquetas -->
      <rect x="44" y="40" width="240" height="34" rx="4" fill="#DFB45A"/>
      <text x="164" y="62" text-anchor="middle" fill="#0D0E10" font-family="Arial, sans-serif" font-size="14" font-weight="bold">
        ${escapeHTML(label.toUpperCase())} · ${escapeHTML(zone.toUpperCase())}
      </text>
      <text x="400" y="432" text-anchor="middle" fill="#F2D48B" font-family="Georgia, serif" font-size="26" font-style="italic">
        ${escapeHTML(roomsText)}
      </text>
      <text x="400" y="466" text-anchor="middle" fill="#FFFFFF" font-family="Arial, sans-serif" font-size="20" font-weight="bold">
        ${escapeHTML(priceLabel)}
      </text>
    </svg>
  `.trim();

  return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
}

const PROPERTIES = [
  {
    id: "NDR-101",
    title: "Apartamento Moderno en Cuba",
    category: "Apartamentos",
    subtype: "Apartamento en Conjunto Cerrado",
    zone: "Cuba",
    neighborhood: "Cuba · Av. de las Américas",
    price: 195000000,
    priceLabel: "$195.000.000 COP",
    beds: 3,
    baths: 2,
    parking: 1,
    area: 68,
    badge: "Apartamento",
    featuredRank: 1,
    remoteImage: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1000&q=80",
    fallbackImage: makePropertyPlaceholder("Apartamento", "Cuba", "$195.000.000 COP", "3 Hab · 2 Baños · 68 m²"),
    description: "Apartamento iluminado con buena conectividad hacia el transporte público, comercio y zonas de servicios de Cuba en Pereira.",
    features: [
      "Sala-comedor con excelente iluminación natural",
      "Cocina integral con zona de ropas independiente",
      "3 habitaciones con clóset y 2 baños",
      "Conjunto con portería, zonas comunes y parqueadero"
    ]
  },
  {
    id: "NDR-102",
    title: "Casa en Conjunto Cerrado en Vía Condina",
    category: "Casas",
    subtype: "Casa en Conjunto Cerrado",
    zone: "Vía Condina",
    neighborhood: "Vía Condina · Sector Residencial",
    price: 310000000,
    priceLabel: "$310.000.000 COP",
    beds: 3,
    baths: 3,
    parking: 2,
    area: 124,
    badge: "Casa",
    featuredRank: 2,
    remoteImage: "https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=1000&q=80",
    fallbackImage: makePropertyPlaceholder("Casa", "Vía Condina", "$310.000.000 COP", "3 Hab · 3 Baños · 124 m²"),
    description: "Casa familiar en entorno tranquilo sobre Vía Condina, con distribución funcional en dos niveles y acceso ágil.",
    features: [
      "Entorno residencial tranquilo y arbolado",
      "Patio interior y zona social acogedora",
      "3 habitaciones amplias y estudio",
      "Parqueadero doble y vigilancia en el conjunto"
    ]
  },
  {
    id: "NDR-103",
    title: "Casa Contemporánea en Cerritos",
    category: "Casas",
    subtype: "Casa Residencial Independiente",
    zone: "Cerritos",
    neighborhood: "Cerritos · Corredor Campestre",
    price: 780000000,
    priceLabel: "$780.000.000 COP",
    beds: 4,
    baths: 4,
    parking: 3,
    area: 245,
    badge: "Casa",
    featuredRank: 3,
    remoteImage: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80",
    fallbackImage: makePropertyPlaceholder("Casa", "Cerritos", "$780.000.000 COP", "4 Hab · 4 Baños · 245 m²"),
    description: "Residencia de diseño contemporáneo en Cerritos con amplios espacios sociales, ventilación natural y zona exterior.",
    features: [
      "Diseño contemporáneo con área social amplia",
      "Terraza cubierta y jardín privado",
      "4 habitaciones, principal con vestier y baño",
      "Buena valorización y acceso vial"
    ]
  }
];

function getPropertyImageSrc(item) {
  return item.remoteImage || item.fallbackImage;
}

const state = {
  zone: "todas",
  type: "todos",
  budget: "todos",
  tab: "todos",
  sort: "featured"
};

function matchesBudget(price, budgetFilter) {
  switch (budgetFilter) {
    case "150-250":
      return price >= 150000000 && price <= 250000000;
    case "250-350":
      return price > 250000000 && price <= 350000000;
    case "350-plus":
      return price > 350000000;
    default:
      return true;
  }
}

function getFilteredProperties() {
  return PROPERTIES
    .filter(function (item) {
      var zoneOk = state.zone === "todas" || item.zone === state.zone;
      var tabOk = state.tab === "todos" || item.category === state.tab;
      var typeOk = state.type === "todos" || item.category === state.type;
      var budgetOk = matchesBudget(item.price, state.budget);
      return zoneOk && tabOk && typeOk && budgetOk;
    })
    .sort(function (a, b) {
      switch (state.sort) {
        case "price-asc":
          return a.price - b.price;
        case "price-desc":
          return b.price - a.price;
        case "area-desc":
          return b.area - a.area;
        default:
          return a.featuredRank - b.featuredRank;
      }
    });
}

function renderProperties() {
  var grid = document.getElementById("properties-grid");
  var emptyState = document.getElementById("empty-state");
  var summary = document.getElementById("results-summary");
  if (!grid || !emptyState || !summary) return;

  var filtered = getFilteredProperties();

  var countTodos = document.getElementById("count-todos");
  var countCasas = document.getElementById("count-casas");
  var countApartamentos = document.getElementById("count-apartamentos");
  if (countTodos) countTodos.textContent = PROPERTIES.length;
  if (countCasas) countCasas.textContent = PROPERTIES.filter(function (p) { return p.category === "Casas"; }).length;
  if (countApartamentos) countApartamentos.textContent = PROPERTIES.filter(function (p) { return p.category === "Apartamentos"; }).length;

  document.querySelectorAll(".category-tab, .tab-btn").forEach(function (btn) {
    var isActive = btn.dataset.tab === state.tab;
    btn.classList.toggle("active", isActive);
    btn.classList.toggle("text-habitta-muted", !isActive);
  });

  var filterZone = document.getElementById("filter-zone");
  var filterType = document.getElementById("filter-type");
  var filterBudget = document.getElementById("filter-budget");
  var sortSelect = document.getElementById("sort-select");
  if (filterZone) filterZone.value = state.zone;
  if (filterType) filterType.value = state.type;
  if (filterBudget) filterBudget.value = state.budget;
  if (sortSelect) sortSelect.value = state.sort;

  if (filtered.length === 0) {
    grid.innerHTML = "";
    emptyState.classList.remove("hidden");
    emptyState.classList.add("visible");
    summary.innerHTML = "Mostrando <strong>0</strong> propiedades con los criterios actuales";
    return;
  }

  emptyState.classList.add("hidden");
  emptyState.classList.remove("visible");
  summary.innerHTML = "Mostrando <strong>" + filtered.length + "</strong> " + (filtered.length === 1 ? "propiedad disponible" : "propiedades disponibles") + " en Pereira";

  grid.innerHTML = filtered
    .map(function (item) {
      return (
        '<article class="card property-card">' +
          '<div class="card-media">' +
            '<img src="' + getPropertyImageSrc(item) + '" data-fallback="' + item.fallbackImage + '" onerror="if(this.dataset.fallback && this.src!==this.dataset.fallback){this.src=this.dataset.fallback;}" alt="' + escapeHTML(item.title) + '" class="property-img" />' +
            '<span class="badge-left">' + escapeHTML(item.badge) + '</span>' +
            '<span class="badge-right">' + escapeHTML(item.zone) + '</span>' +
            '<span class="card-code">' + escapeHTML(item.id) + '</span>' +
          '</div>' +
          '<div class="card-body">' +
            '<div>' +
              '<div class="card-zone">' + escapeHTML(item.neighborhood) + '</div>' +
              '<h3 class="card-title font-serif">' + escapeHTML(item.title) + '</h3>' +
              '<p class="card-desc">' + escapeHTML(item.description) + '</p>' +
              '<div class="specs">' +
                '<div class="spec-box"><strong>' + item.beds + '</strong>Hab.</div>' +
                '<div class="spec-box"><strong>' + item.baths + '</strong>Baños</div>' +
                '<div class="spec-box"><strong>' + item.area + ' m²</strong>Área</div>' +
              '</div>' +
            '</div>' +
            '<div class="card-footer">' +
              '<span class="price">' + escapeHTML(item.priceLabel) + '</span>' +
              '<button type="button" data-open-modal="' + escapeHTML(item.id) + '" class="btn-brand open-property-btn">Ver detalle</button>' +
            '</div>' +
          '</div>' +
        '</article>'
      );
    })
    .join("");

  document.querySelectorAll(".open-property-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      openPropertyModal(btn.dataset.openModal);
    });
  });
}

function openPropertyModal(propertyId) {
  var item = PROPERTIES.find(function (p) { return p.id === propertyId; });
  if (!item) return;

  var modal = document.getElementById("property-modal");
  var modalImg = document.getElementById("modal-image");
  modalImg.dataset.fallback = item.fallbackImage;
  modalImg.onerror = function () {
    if (modalImg.dataset.fallback && modalImg.src !== modalImg.dataset.fallback) {
      modalImg.src = modalImg.dataset.fallback;
    }
  };
  modalImg.src = getPropertyImageSrc(item);
  modalImg.alt = item.title;

  document.getElementById("modal-code-zone").textContent = item.id + " · " + item.neighborhood;
  document.getElementById("modal-title").textContent = item.title;
  document.getElementById("modal-price").textContent = item.priceLabel;
  document.getElementById("modal-description").textContent = item.description;

  var modalBadges = document.getElementById("modal-badges");
  if (modalBadges) {
    modalBadges.innerHTML =
      '<span class="badge-left">' + escapeHTML(item.category) + "</span>" +
      '<span class="badge-right">' + escapeHTML(item.subtype) + "</span>";
  }

  document.getElementById("modal-specs").innerHTML =
    '<div class="spec-box"><strong>' + item.beds + '</strong>Habitaciones</div>' +
    '<div class="spec-box"><strong>' + item.baths + '</strong>Baños</div>' +
    '<div class="spec-box"><strong>' + item.parking + '</strong>Parqueaderos</div>' +
    '<div class="spec-box"><strong>' + item.area + ' m²</strong>Área</div>';

  document.getElementById("modal-features").innerHTML = item.features
    .map(function (feat) {
      return "<li>✓ " + escapeHTML(feat) + "</li>";
    })
    .join("");

  var waMessage = encodeURIComponent(
    "Hola NIDARA CO, me interesa recibir información sobre la propiedad " + item.title + " (" + item.id + ") en " + item.zone + " por " + item.priceLabel + "."
  );
  document.getElementById("modal-whatsapp-link").href = "https://wa.me/573150000000?text=" + waMessage;

  modal.classList.remove("hidden");
  modal.classList.add("open");
  modal.classList.add("flex");
  document.body.style.overflow = "hidden";
}

function closePropertyModal() {
  var modal = document.getElementById("property-modal");
  if (!modal) return;
  modal.classList.add("hidden");
  modal.classList.remove("open");
  modal.classList.remove("flex");
  document.body.style.overflow = "";
}

function resetAllFilters() {
  state.zone = "todas";
  state.type = "todos";
  state.budget = "todos";
  state.tab = "todos";
  state.sort = "featured";
  renderProperties();
}

document.addEventListener("DOMContentLoaded", function () {
  renderProperties();

  var yearEl = document.getElementById("current-year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  var menuBtn = document.getElementById("mobile-menu-btn");
  var mobileMenu = document.getElementById("mobile-menu");
  var iconOpen = document.getElementById("menu-icon-open");
  var iconClose = document.getElementById("menu-icon-close");

  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener("click", function () {
      var isHidden = mobileMenu.classList.contains("hidden");
      mobileMenu.classList.toggle("hidden", !isHidden);
      if (iconOpen) iconOpen.classList.toggle("hidden", isHidden);
      if (iconClose) iconClose.classList.toggle("hidden", !isHidden);
    });
  }

  document.querySelectorAll(".mobile-nav-link").forEach(function (link) {
    link.addEventListener("click", function () {
      if (mobileMenu) mobileMenu.classList.add("hidden");
      if (iconOpen) iconOpen.classList.remove("hidden");
      if (iconClose) iconClose.classList.add("hidden");
    });
  });

  var searchForm = document.getElementById("search-form");
  if (searchForm) {
    searchForm.addEventListener("submit", function (e) {
      e.preventDefault();
      state.zone = document.getElementById("filter-zone").value;
      state.type = document.getElementById("filter-type").value;
      state.budget = document.getElementById("filter-budget").value;
      if (state.type !== "todos") {
        state.tab = state.type;
      }
      renderProperties();
      var propSection = document.getElementById("propiedades");
      if (propSection) propSection.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }

  document.querySelectorAll(".quick-filter-btn, .pill").forEach(function (btn) {
    btn.addEventListener("click", function () {
      if (btn.dataset.quickType) {
        state.type = btn.dataset.quickType;
        state.tab = btn.dataset.quickType;
      }
      if (btn.dataset.quickBudget) {
        state.budget = btn.dataset.quickBudget;
      }
      if (btn.dataset.quickZone) {
        state.zone = btn.dataset.quickZone;
      }
      renderProperties();
      var propSection = document.getElementById("propiedades");
      if (propSection) propSection.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  document.querySelectorAll(".category-tab, .tab-btn").forEach(function (tab) {
    tab.addEventListener("click", function () {
      state.tab = tab.dataset.tab;
      state.type = tab.dataset.tab === "todos" ? "todos" : tab.dataset.tab;
      renderProperties();
    });
  });

  var sortSelect = document.getElementById("sort-select");
  if (sortSelect) {
    sortSelect.addEventListener("change", function (e) {
      state.sort = e.target.value;
      renderProperties();
    });
  }

  var resetBtn = document.getElementById("reset-filters-btn") || document.getElementById("reset-btn");
  if (resetBtn) resetBtn.addEventListener("click", resetAllFilters);

  var emptyResetBtn = document.getElementById("empty-reset-btn");
  if (emptyResetBtn) emptyResetBtn.addEventListener("click", resetAllFilters);

  var closeBtn = document.getElementById("close-modal-btn");
  if (closeBtn) closeBtn.addEventListener("click", closePropertyModal);

  var secCloseBtn = document.getElementById("modal-secondary-close");
  if (secCloseBtn) secCloseBtn.addEventListener("click", closePropertyModal);

  var modalBackdrop = document.getElementById("property-modal");
  if (modalBackdrop) {
    modalBackdrop.addEventListener("click", function (e) {
      if (e.target === e.currentTarget) closePropertyModal();
    });
  }

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closePropertyModal();
  });

  var consignForm = document.getElementById("consign-form");
  var consignSuccess = document.getElementById("consign-success");
  if (consignForm && consignSuccess) {
    consignForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = document.getElementById("owner-name").value.trim();
      var type = document.getElementById("owner-type").value;
      var zone = document.getElementById("owner-zone").value;
      consignSuccess.innerHTML =
        "Gracias, <strong>" + escapeHTML(name) + "</strong>. Registramos la información de tu <strong>" + escapeHTML(type.toLowerCase()) + "</strong> en <strong>" + escapeHTML(zone) + "</strong>. Nuestro equipo en Pereira te contactará pronto.";
      consignSuccess.classList.remove("hidden");
      consignSuccess.style.display = "block";
      consignForm.reset();
    });
  }
});