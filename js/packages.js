(() => {
  const packages = [
    {
      id: "weekend-city-sprint",
      name: "Dubai City Sprint",
      type: "city",
      days: 3,
      price: 21999,
      popularity: 5,
      includes: ["4-star hotel stay", "Airport transfers", "Desert safari (shared)", "City highlights guide"],
      note: "Perfect for a fast Dubai getaway with iconic experiences.",
    },
    {
      id: "coastal-chill-break",
      name: "Bali Bliss Escape",
      type: "beach",
      days: 5,
      price: 34999,
      popularity: 4,
      includes: ["Resort stay", "Daily breakfast", "Temple & waterfall day tour", "Airport transfers"],
      note: "A relaxed Bali plan with nature, culture, and beach time.",
    },
    {
      id: "highland-adventure",
      name: "Manali Snow Retreat",
      type: "mountain",
      days: 7,
      price: 27999,
      popularity: 4,
      includes: ["Hotel stay", "Sightseeing (local)", "Solang Valley visit", "All transfers"],
      note: "Ideal for families who want mountains, snow views, and comfort.",
    },
    {
      id: "wild-ridge-thrill",
      name: "Thailand Island Hopping",
      type: "beach",
      days: 6,
      price: 49999,
      popularity: 3,
      includes: ["Hotel stay", "Phi Phi / island day tour", "Airport transfers", "Support on chat"],
      note: "Best for couples who want beaches plus a little adventure.",
    },
    {
      id: "maldives-luxury",
      name: "Maldives Luxury Stay",
      type: "beach",
      days: 5,
      price: 89999,
      popularity: 4,
      includes: ["Resort stay", "Daily breakfast", "Snorkeling session", "Airport transfers"],
      note: "Premium island stay for honeymoon and luxury travellers.",
    },
    {
      id: "vietnam-discovery",
      name: "Vietnam Discovery Tour",
      type: "city",
      days: 8,
      price: 65999,
      popularity: 3,
      includes: ["Hotels + breakfast", "City transfers", "Guided day tours", "Support on chat"],
      note: "Food, culture, and must-see highlights across Vietnam.",
    },
    {
      id: "paris-romance",
      name: "Paris Romance Getaway",
      type: "city",
      days: 5,
      price: 109999,
      popularity: 3,
      includes: ["Hotel stay", "Seine cruise", "City pass (1 day)", "Airport transfers"],
      note: "A classic Paris plan for couples and first-time visitors.",
    },
    {
      id: "kashmir-valley",
      name: "Kashmir Valley Escape",
      type: "mountain",
      days: 6,
      price: 38999,
      popularity: 4,
      includes: ["Hotel stay", "Local sightseeing", "Shikara ride", "All transfers"],
      note: "Comfort-focused Kashmir itinerary with valley views.",
    },
    {
      id: "ladakh-roadtrip",
      name: "Ladakh Road Trip",
      type: "adventure",
      days: 8,
      price: 54999,
      popularity: 3,
      includes: ["Camps + hotels", "Permits support", "Local driver", "Safety + assistance"],
      note: "High-altitude adventure with iconic routes and views.",
    },
    {
      id: "jaipur-heritage",
      name: "Jaipur Heritage Break",
      type: "city",
      days: 3,
      price: 18999,
      popularity: 4,
      includes: ["Hotel stay", "Fort visit", "Market walk", "Local transfers"],
      note: "Short, budget-friendly heritage trip in the Pink City.",
    },
  ];

  const listEl = document.getElementById("pkg-list");
  const emptyEl = document.getElementById("pkg-empty");
  const countEl = document.getElementById("pkg-count");

  const searchEl = document.getElementById("pkg-search");
  const typeEl = document.getElementById("pkg-type");
  const sortEl = document.getElementById("pkg-sort");
  const resetEl = document.getElementById("pkg-reset");

  if (!listEl) return;

  const money = (value) => `₹${Number(value).toLocaleString("en-IN")}`;

  const normalize = (value) => (value || "").trim().toLowerCase();

  const filterData = () => {
    const q = normalize(searchEl?.value);
    const type = typeEl?.value || "all";

    return packages.filter((p) => {
      const inType = type === "all" || p.type === type;
      const inQuery = !q || normalize(p.name).includes(q) || p.includes.some((x) => normalize(x).includes(q));
      return inType && inQuery;
    });
  };

  const sortData = (items) => {
    const sort = sortEl?.value || "popular";
    const sorted = [...items];
    sorted.sort((a, b) => {
      switch (sort) {
        case "price-asc":
          return a.price - b.price;
        case "price-desc":
          return b.price - a.price;
        case "days-asc":
          return a.days - b.days;
        case "days-desc":
          return b.days - a.days;
        case "popular":
        default:
          return b.popularity - a.popularity;
      }
    });
    return sorted;
  };

  const cardHtml = (p) => {
    const typeLabel = p.type.charAt(0).toUpperCase() + p.type.slice(1);
    const subject = `${p.name} package`;
    return `
      <article class="card package">
        <div class="package-head">
          <div>
            <h3 class="card-title">${p.name}</h3>
            <div class="muted small">${p.days} day${p.days === 1 ? "" : "s"} • ${typeLabel}</div>
          </div>
          <div class="price">${money(p.price)}</div>
        </div>

        <p class="card-text">${p.note}</p>

        <div class="package-meta">
          <span class="tag">${typeLabel}</span>
          <span class="tag tag-soft">${p.days} days</span>
          <span class="tag tag-soft">Best value</span>
        </div>

        <ul class="list">
          ${p.includes.map((x) => `<li>${x}</li>`).join("")}
        </ul>

        <div class="package-actions">
          <button class="btn btn-primary" type="button" data-open-booking data-subject="${subject}">Book / Enquire</button>
          <button class="btn btn-secondary" type="button" data-open-booking data-subject="${subject}">Book</button>
        </div>
      </article>
    `;
  };

  const render = () => {
    const filtered = sortData(filterData());
    listEl.innerHTML = filtered.map(cardHtml).join("");

    if (countEl) countEl.textContent = `${filtered.length} package${filtered.length === 1 ? "" : "s"} shown`;

    const isEmpty = filtered.length === 0;
    if (emptyEl) emptyEl.hidden = !isEmpty;
    listEl.toggleAttribute("hidden", isEmpty);

    // Booking handled via modal buttons in the card HTML.
  };

  const reset = () => {
    if (searchEl) searchEl.value = "";
    if (typeEl) typeEl.value = "all";
    if (sortEl) sortEl.value = "popular";
    render();
  };

  searchEl?.addEventListener("input", render);
  typeEl?.addEventListener("change", render);
  sortEl?.addEventListener("change", render);
  resetEl?.addEventListener("click", reset);

  render();
})();
