const destinations = [
  {
    id: 1,
    country: "BAA — Dubay",
    flag: "🇦🇪",
    region: "asia",
    airline: "Emirates / FlyDubai",
    route: "TAS → DXB",
    duration: "3s 45m",
    visaType: "E-Visa / Oson",
    price: 340
  },
  {
    id: 2,
    country: "Turkiya — Istanbul",
    flag: "🇹🇷",
    region: "europe",
    airline: "Turkish Airlines",
    route: "TAS → IST",
    duration: "5s 10m",
    visaType: "Vizasiz (90 kun)",
    price: 295
  },
  {
    id: 3,
    country: "Germaniya — Frankfurt",
    flag: "🇩🇪",
    region: "europe",
    airline: "Lufthansa",
    route: "TAS → FRA",
    duration: "6s 35m",
    visaType: "Shengen Viza",
    price: 540
  },
  {
    id: 4,
    country: "Janubiy Koreya — Seul",
    flag: "🇰🇷",
    region: "asia",
    airline: "Korean Air / Asiana",
    route: "TAS → ICN",
    duration: "6s 50m",
    visaType: "K-ETA / Viza",
    price: 490
  },
  {
    id: 5,
    country: "AQSH — Nyu-York",
    flag: "🇺🇸",
    region: "america",
    airline: "Turkish / Qatar + Partner",
    route: "TAS → JFK",
    duration: "14s 20m",
    visaType: "B1/B2 Viza",
    price: 860
  },
  {
    id: 6,
    country: "Yaponiya — Tokio",
    flag: "🇯🇵",
    region: "asia",
    airline: "ANA /JAL Partner",
    route: "TAS → HND",
    duration: "9s 15m",
    visaType: "Turistik Viza",
    price: 670
  }
];

let selectedRegion = "all";
let searchTerm = "";

const gridEl = document.getElementById("destinationsGrid");
const tabsEl = document.getElementById("regionTabs");
const searchEl = document.getElementById("destSearch");
const liveRouteEl = document.getElementById("liveRoute");

const modalEl = document.getElementById("bookingModal");
const openTopBtn = document.getElementById("openModalTopBtn");
const openHeroBtn = document.getElementById("openModalHeroBtn");
const closeModalBtn = document.getElementById("closeModalBtn");
const bookingForm = document.getElementById("bookingForm");
const formDestination = document.getElementById("formDestination");
const formFeedback = document.getElementById("formFeedback");

function renderDestinations() {
  const list = destinations.filter((item) => {
    const matchRegion = selectedRegion === "all" || item.region === selectedRegion;
    const matchSearch =
      item.country.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.airline.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.route.toLowerCase().includes(searchTerm.toLowerCase());
    return matchRegion && matchSearch;
  });

  if (list.length === 0) {
    gridEl.innerHTML = `<p style="color:#94a3b8;">Bu qidiruv bo‘yicha reys topilmadi.</p>`;
    return;
  }

  gridEl.innerHTML = list
    .map(
      (dest) => `
      <article class="dest-card" onmouseenter="liveRouteEl.textContent = '${dest.route}'">
        <div>
          <div class="dest-top">
            <span class="dest-flag">${dest.flag}</span>
            <span class="visa-badge">${dest.visaType}</span>
          </div>
          <h3 class="dest-title">${dest.country}</h3>
          <p class="dest-airline">✈ ${dest.airline}</p>

          <div class="dest-meta">
            <div>
              <span>Yo‘nalish</span>
              <strong>${dest.route}</strong>
            </div>
            <div>
              <span>Parvoz vaqti</span>
              <strong>${dest.duration}</strong>
            </div>
          </div>
        </div>

        <div class="dest-footer">
          <div class="price-tag">
            <strong>$${dest.price}</strong>
            <small>bir tomonga boshlang‘ich</small>
          </div>
          <button type="button" class="select-flight-btn" onclick="openBooking('${dest.country} (${dest.route})')">
            Tanlash
          </button>
        </div>
      </article>
    `
    )
    .join("");
}

function openBooking(presetDestination = "") {
  formDestination.value = presetDestination;
  formFeedback.textContent = "";
  modalEl.classList.add("open");
  modalEl.setAttribute("aria-hidden", "false");
}

function closeBooking() {
  modalEl.classList.remove("open");
  modalEl.setAttribute("aria-hidden", "true");
}

tabsEl.addEventListener("click", (e) => {
  const btn = e.target.closest(".tab-btn");
  if (!btn) return;

  document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");
  selectedRegion = btn.dataset.region;
  renderDestinations();
});

searchEl.addEventListener("input", (e) => {
  searchTerm = e.target.value.trim();
  renderDestinations();
});

openTopBtn.addEventListener("click", () => openBooking());
openHeroBtn.addEventListener("click", () => openBooking());
closeModalBtn.addEventListener("click", closeBooking);

modalEl.addEventListener("click", (e) => {
  if (e.target === modalEl) closeBooking();
});

bookingForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const destValue = formDestination.value.trim();
  const nameValue = document.getElementById("formName").value.trim();
  formFeedback.textContent = `Rahmat, ${nameValue}! "${destValue}" bo‘yicha so‘rovingiz qabul qilindi.`;
  bookingForm.reset();
  formDestination.value = destValue;
});

renderDestinations();