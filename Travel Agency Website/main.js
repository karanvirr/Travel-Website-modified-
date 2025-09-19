// Travel Agency Assignment 2 JS

// --- Packages Data & Table Rendering ---
const packages = [
  { id: 1, destination: "Bali", durationDays: 5, basePrice: 800, season: "High" },
  { id: 2, destination: "Paris", durationDays: 7, basePrice: 1200, season: "Low" },
  { id: 3, destination: "Swiss Alps", durationDays: 6, basePrice: 1500, season: "Mid" },
  { id: 4, destination: "Tokyo", durationDays: 8, basePrice: 1700, season: "High" }
];

function getSeasonMultiplier(season) {
  switch (season) {
    case "High": return 1.3;
    case "Mid": return 1.15;
    case "Low": return 1.0;
    default: return 1.0;
  }
}

function calcFinalPrice(pkg) {
  let price = pkg.basePrice * getSeasonMultiplier(pkg.season);
  // Weekend surcharge if duration includes Saturday/Sunday (simulate)
  if (pkg.durationDays >= 7) price += 100;
  return price;
}

function renderPackagesTable() {
  const table = document.getElementById("packages-table");
  if (!table) return;
  table.innerHTML = `<tr><th>ID</th><th>Destination</th><th>Days</th><th>Base Price</th><th>Season</th><th>Final Price</th></tr>`;
  packages.forEach(pkg => {
    const finalPrice = calcFinalPrice(pkg);
    table.innerHTML += `<tr><td>${pkg.id}</td><td>${pkg.destination}</td><td>${pkg.durationDays}</td><td>$${pkg.basePrice}</td><td>${pkg.season}</td><td>$${finalPrice.toFixed(2)}</td></tr>`;
  });
}

// --- Booking Price Estimator ---
function calcBookingPrice() {
  const pkgId = parseInt(document.getElementById("booking-package").value);
  const checkInVal = document.getElementById("check-in").value;
  const checkOutVal = document.getElementById("check-out").value;
  const guests = parseInt(document.getElementById("guests").value);
  const promoCode = document.getElementById("promo-code").value.trim().toUpperCase();
  if (!checkInVal || !checkOutVal) return 0;
  const checkIn = new Date(checkInVal);
  const checkOut = new Date(checkOutVal);
  let nights = (checkOut - checkIn) / (1000 * 60 * 60 * 24);
  if (isNaN(nights) || nights < 1) nights = 1;
  let pkg = packages.find(p => p.id === pkgId) || packages[0];
  let perNightPrice = calcFinalPrice(pkg) / pkg.durationDays;
  let price = perNightPrice * nights;
  // Weekend surcharge calculation
  let weekendCount = 0;
  if (!isNaN(checkIn) && !isNaN(checkOut)) {
    let current = new Date(checkIn);
    while (current < checkOut) {
      const day = current.getDay();
      if (day === 0 || day === 6) weekendCount++;
      current.setDate(current.getDate() + 1);
    }
    price += weekendCount * 100;
  }
  if (guests > 2) price *= 1.2;
  switch (promoCode) {
    case "EARLYBIRD": price *= 0.9; break;
    case "SUMMER": price *= 0.95; break;
    // add more codes as needed
  }
  return price;
}

function updateBookingTotal() {
  const total = calcBookingPrice();
  document.getElementById("booking-total").textContent = `$${total.toFixed(2)}`;
  // Validation
  const requiredFields = ["booking-package", "check-in", "check-out", "guests"];
  let valid = requiredFields.every(id => document.getElementById(id).value);
  document.getElementById("booking-submit").disabled = !valid;
}

// --- Gallery Modal & Attribute Logic ---
function openGalleryModal(e) {
  const thumb = e.target.closest(".gallery-thumb");
  if (!thumb) return;
  const largeSrc = thumb.getAttribute("data-large");
  const alt = thumb.getAttribute("alt") || "Gallery Image";
  const modal = document.getElementById("gallery-modal");
  const modalImg = document.getElementById("modal-img");
  modalImg.src = largeSrc;
  modalImg.alt = alt;
  modalImg.title = alt;
  modal.style.display = "block";
}
function closeGalleryModal() {
  document.getElementById("gallery-modal").style.display = "none";
}

function renderGallery() {
  const gallery = document.getElementById("gallery");
  if (!gallery) return;
  const images = [
    { thumb: "images/pic1.jpg", large: "images/pic1.jpg", alt: "Bali Beach" },
    { thumb: "images/pic2.jpg", large: "images/pic2.jpg", alt: "Paris" },
    { thumb: "images/pic3.jpg", large: "images/pic3.jpg", alt: "Swiss Alps" },
    { thumb: "images/pic4.jpg", large: "images/pic4.jpg", alt: "Tokyo" }
  ];
  gallery.innerHTML = "";
  images.forEach(img => {
    gallery.innerHTML += `<img class='gallery-thumb' src='${img.thumb}' data-large='${img.large}' alt='${img.alt}' style='width:100px;cursor:pointer;margin:5px;'>`;
  });
  gallery.querySelectorAll(".gallery-thumb").forEach(el => {
    el.addEventListener("click", openGalleryModal);
  });
}

// --- Nav Highlight & Scroll ---
function updateNavActive() {
  const navLinks = document.querySelectorAll("nav a");
  navLinks.forEach(link => {
    if (window.location.href.includes(link.getAttribute("href"))) {
      link.classList.add("active");
      link.scrollIntoView({ behavior: "smooth", block: "center" });
    } else {
      link.classList.remove("active");
    }
  });
}

// --- Init ---
document.addEventListener("DOMContentLoaded", () => {
  renderPackagesTable();
  renderGallery();
  updateNavActive();
  // Booking form listeners
  ["booking-package", "check-in", "check-out", "guests", "promo-code"].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.addEventListener("change", updateBookingTotal);
  });
  // Gallery modal close
  const modal = document.getElementById("gallery-modal");
  if (modal) modal.addEventListener("click", closeGalleryModal);
});
