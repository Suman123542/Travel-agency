(() => {
  const data = [
    {
      id: "bali",
      name: "Bali",
      desc: "Beach clubs, temples, waterfalls, and sunsets.",
      category: "beach",
      budget: "mid",
      days: "4–6 days",
      style: "beach",
      trip: "couple",
      tags: ["bali", "beach", "temples", "relax"],
      img: "assets/images/real/destination-bali.jpg",
    },
    {
      id: "manali",
      name: "Manali",
      desc: "Snow views, cafés, mountain drives, and adventure activities.",
      category: "mountain",
      budget: "mid",
      days: "5–8 days",
      style: "adventure",
      trip: "family",
      tags: ["manali", "mountain", "snow", "nature"],
      img: "assets/images/real/destination-manali.jpg",
    },
    {
      id: "thailand",
      name: "Thailand",
      desc: "Island hopping, markets, beaches, and street food.",
      category: "beach",
      budget: "high",
      days: "4–7 days",
      style: "beach",
      trip: "couple",
      tags: ["thailand", "phuket", "krabi", "street food"],
      img: "assets/images/real/destination-thailand.jpg",
    },
    {
      id: "goa",
      name: "Goa",
      desc: "Beach shacks, water sports, and sunset cruises.",
      category: "beach",
      budget: "mid",
      days: "3–5 days",
      style: "luxury",
      trip: "single",
      tags: ["goa", "beach", "nightlife", "water sports"],
      img: "assets/images/real/destination-goa.jpg",
    },
    {
      id: "singapore",
      name: "Singapore",
      desc: "City skyline, gardens, and world-class attractions.",
      category: "city",
      budget: "high",
      days: "3–5 days",
      style: "cultural",
      trip: "family",
      tags: ["singapore", "city", "shopping", "food"],
      img: "assets/images/real/destination-singapore.jpg",
    },
    {
      id: "dubai",
      name: "Dubai",
      desc: "Desert safari, skyline views, shopping, and luxury stays.",
      category: "city",
      budget: "high",
      days: "4–6 days",
      style: "wildlife",
      trip: "couple",
      tags: ["dubai", "city", "shopping", "safari"],
      img: "assets/images/real/destination-dubai.jpg",
    },
    {
      id: "maldives",
      name: "Maldives",
      desc: "Overwater villas, clear lagoons, and the calmest sunsets.",
      category: "beach",
      budget: "high",
      days: "4–6 days",
      style: "luxury",
      trip: "couple",
      tags: ["maldives", "luxury", "beach", "snorkel"],
      img: "assets/images/real/destination-maldives.jpg",
    },
    {
      id: "vietnam",
      name: "Vietnam",
      desc: "Street food, heritage towns, and scenic coastal routes.",
      category: "city",
      budget: "mid",
      days: "6–9 days",
      style: "cultural",
      trip: "family",
      tags: ["vietnam", "culture", "food", "city"],
      img: "assets/images/real/destination-vietnam.jpg",
    },
    {
      id: "paris",
      name: "Paris",
      desc: "Art museums, cafés, river cruises, and iconic city views.",
      category: "city",
      budget: "high",
      days: "4–6 days",
      style: "cultural",
      trip: "couple",
      tags: ["paris", "culture", "city", "shopping"],
      img: "assets/images/real/destination-paris.jpg",
    },
    {
      id: "kashmir",
      name: "Kashmir",
      desc: "Valley views, houseboats, and unforgettable mountain scenery.",
      category: "mountain",
      budget: "mid",
      days: "5–8 days",
      style: "adventure",
      trip: "family",
      tags: ["kashmir", "mountain", "nature", "snow"],
      img: "assets/images/real/destination-kashmir.jpg",
    },
    {
      id: "ladakh",
      name: "Ladakh",
      desc: "High-altitude drives, monasteries, and starry nights.",
      category: "adventure",
      budget: "mid",
      days: "6–9 days",
      style: "adventure",
      trip: "single",
      tags: ["ladakh", "adventure", "mountains", "road trip"],
      img: "assets/images/real/destination-ladakh.jpg",
    },
    {
      id: "jaipur",
      name: "Jaipur",
      desc: "Forts, palaces, markets, and the Pink City charm.",
      category: "city",
      budget: "low",
      days: "2–4 days",
      style: "cultural",
      trip: "family",
      tags: ["jaipur", "culture", "history", "shopping"],
      img: "assets/images/real/destination-jaipur.jpg",
    },
  ];

  const listEl = document.getElementById("dest-list");
  const emptyEl = document.getElementById("dest-empty");
  const countEl = document.getElementById("dest-count");

  const searchEl = document.getElementById("dest-search");
  const styleButtons = Array.from(document.querySelectorAll("[data-style-filter]"));

  if (!listEl) return;

  const normalize = (value) => (value || "").trim().toLowerCase();

  const matches = (item, query, style) => {
    const q = normalize(query);
    const inText =
      q.length === 0 ||
      normalize(item.name).includes(q) ||
      normalize(item.desc).includes(q) ||
      item.tags.some((t) => normalize(t).includes(q));

    const inStyle = style === "all" || item.style === style;

    return inText && inStyle;
  };

  const cardHtml = (item) => {
    const categoryLabel = item.category.charAt(0).toUpperCase() + item.category.slice(1);
    const budgetLabel = item.budget === "low" ? "Low budget" : item.budget === "mid" ? "Mid budget" : "Premium";
    const subject = `${item.name} destination`;
    return `
      <article class="card">
        <img class="card-img" src="${item.img}" alt="${item.name} illustration" loading="lazy" />
        <div class="card-body">
          <h3 class="card-title">${item.name}</h3>
          <p class="card-text">${item.desc}</p>
          <div class="card-meta">
            <span class="tag">${categoryLabel}</span>
            <span class="tag tag-soft">${item.days}</span>
            <span class="tag tag-soft">${budgetLabel}</span>
          </div>
          <div class="section-actions">
            <button class="btn btn-primary btn-sm" type="button" data-open-booking data-subject="${subject}">Enquire</button>
            <a class="btn btn-ghost btn-sm" href="packages.html">See packages</a>
          </div>
        </div>
      </article>
    `;
  };

  const render = () => {
    const query = searchEl?.value || "";
    const activeStyle =
      styleButtons.find((btn) => btn.classList.contains("is-active"))?.getAttribute("data-style-filter") || "all";

    const filtered = data.filter((d) => matches(d, query, activeStyle));
    listEl.innerHTML = filtered.map(cardHtml).join("");

    if (countEl) {
      countEl.textContent = `${filtered.length} destination${filtered.length === 1 ? "" : "s"} shown`;
    }

    const isEmpty = filtered.length === 0;
    if (emptyEl) emptyEl.hidden = !isEmpty;
    listEl.toggleAttribute("hidden", isEmpty);
  };

  searchEl?.addEventListener("input", render);

  styleButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      styleButtons.forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      render();
    });
  });

  render();
})();
