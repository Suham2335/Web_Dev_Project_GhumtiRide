const destinationData = {
  Mustang: {
    title: "Mustang",
    subtitle:
      "A dramatic Himalayan region of deep valleys, high mountains and distinctive dry landscapes.",
    description:
      "Mustang is known for its trans-Himalayan scenery, traditional settlements and the Kali Gandaki valley. A ride towards Mustang is a multi-day mountain journey, so plan enough time, check current road conditions and prepare for changing weather.",
    highlights: [
      "Jomsom and the Kali Gandaki valley",
      "Kagbeni and its traditional settlement",
      "Marpha village",
      "Lo Manthang in Upper Mustang",
      "Muktinath (plan as a separate stop if it fits your route)",
    ],
    note: "Upper Mustang may require a special permit and travel arrangements. Check current official requirements before travelling. Road conditions can change quickly.",
    coords: [28.9985, 83.8473],
    search: "Mustang Nepal",
  },
  Pokhara: {
    title: "Pokhara",
    subtitle: "A lakeside city surrounded by the Annapurna mountain range.",
    description:
      "Pokhara is a popular destination for riders looking for lakeside views, mountain scenery and a relaxed base for exploring the surrounding area. It can also be used as a starting point for longer journeys towards the Annapurna region.",
    highlights: [
      "Phewa Lake and Lakeside",
      "World Peace Pagoda viewpoint",
      "Sarangkot viewpoint",
      "Davis Falls",
      "Begnas Lake",
    ],
    note: "Allow extra time for viewpoints and local traffic. Check weather and road conditions before setting off for nearby hill destinations.",
    coords: [28.2096, 83.9856],
    search: "Pokhara Nepal",
  },
  Manang: {
    title: "Manang",
    subtitle: "A high Himalayan settlement in the Annapurna region.",
    description:
      "Manang is a mountain destination reached through the Marsyangdi valley. The journey includes changing terrain and high-altitude conditions, so it is best approached with careful preparation and a flexible itinerary.",
    highlights: [
      "Besisahar gateway",
      "Chame",
      "Pisang",
      "Manang village",
      "Views of the Annapurna range",
    ],
    note: "High-altitude travel needs acclimatisation and careful planning. Verify road access, weather and local advice before departure.",
    coords: [28.6667, 84.0167],
    search: "Manang Nepal",
  },
  Kalinchowk: {
    title: "Kalinchowk",
    subtitle:
      "A hilltop destination known for Himalayan views and the Kalinchowk Bhagwati temple.",
    description:
      "Kalinchowk is a popular highland escape from the Kathmandu Valley. The route passes through the Dolakha area and climbs towards Kuri village and the hilltop temple area.",
    highlights: [
      "Charikot",
      "Kuri Village",
      "Kalinchowk Bhagwati Temple",
      "Himalayan viewpoints",
    ],
    note: "The upper approach can be steep and weather-dependent. Check local road conditions, especially during winter and monsoon.",
    coords: [27.69, 86.05],
    search: "Kalinchowk Nepal",
  },
  Sailung: {
    title: "Sailung",
    subtitle:
      "Rolling green hills and wide Himalayan panoramas in eastern Nepal.",
    description:
      "Sailung is known for its hilltop landscape and sweeping views across the surrounding hills and Himalayan range. It is a scenic ride for travellers who enjoy quieter countryside routes.",
    highlights: [
      "Mude",
      "Sailung viewpoint",
      "Rolling hill landscapes",
      "Local village trails",
    ],
    note: "Some approach roads may be rough or weather-sensitive. Confirm the latest local conditions before riding.",
    coords: [27.55, 86.18],
    search: "Sailung Nepal",
  },
  Lumbini: {
    title: "Lumbini",
    subtitle:
      "A UNESCO World Heritage site and an important pilgrimage destination.",
    description:
      "Lumbini is recognised as the birthplace of Gautama Buddha. The Sacred Garden and surrounding monastic zone make it a destination for cultural and heritage travel.",
    highlights: [
      "Maya Devi Temple",
      "Sacred Garden",
      "Ashoka Pillar",
      "Monastic Zone",
      "World Peace Pagoda",
    ],
    note: "Respect site rules and dress appropriately at religious and heritage locations. Allow time to explore the monastic zone.",
    coords: [27.4698, 83.275],
    search: "Lumbini Nepal",
  },
  Ilam: {
    title: "Ilam",
    subtitle:
      "Eastern Nepal's tea gardens, green hills and peaceful viewpoints.",
    description:
      "Ilam is known for its tea-growing landscapes, cool climate and green hills. It is a longer ride from Kathmandu, making it suitable for a multi-day itinerary.",
    highlights: [
      "Kanyam tea gardens",
      "Fikkal Bazaar",
      "Antu Danda sunrise viewpoint",
      "Ilam Bazaar",
    ],
    note: "The journey from Kathmandu is long. Plan an overnight stop if needed and check weather conditions in the eastern hills.",
    coords: [26.91, 87.93],
    search: "Ilam Nepal",
  },
  Muktinath: {
    title: "Muktinath",
    subtitle: "A sacred high-altitude destination in the Mustang region.",
    description:
      "Muktinath is a major pilgrimage site in the Mustang region, set amid dramatic mountain landscapes. The journey commonly passes through the Kali Gandaki corridor and requires careful preparation.",
    highlights: [
      "Muktinath Temple",
      "Jomsom",
      "Kagbeni",
      "Marpha",
      "Kali Gandaki valley",
    ],
    note: "The destination is at high altitude. Check road access, weather and any local travel requirements before departure.",
    coords: [28.817, 83.871],
    search: "Muktinath Nepal",
  },
};
const destinationName =
  new URLSearchParams(location.search).get("place") || "Mustang";
const destination =
  destinationData[destinationName] || destinationData["Mustang"];
let galleryItems = [],
  galleryIndex = 0;

function initDestinationPage() {
  document.title = `${destination.title} | GhumtiRide`;
  document.getElementById("destinationTitle").textContent = destination.title;
  document.getElementById("destinationSubtitle").textContent =
    destination.subtitle;
  document.getElementById("destinationHeading").textContent =
    `Explore ${destination.title}`;
  document.getElementById("destinationDescription").textContent =
    destination.description;
  document.getElementById("destinationHighlights").innerHTML =
    destination.highlights.map((x) => `<li>${escapeHTML(x)}</li>`).join("");
  document.getElementById("destinationTravelNote").textContent =
    destination.note;
  document.getElementById("destinationFacts").innerHTML =
    `<div class="destination-fact"><b>${destination.title}</b><span>Destination</span></div><div class="destination-fact"><b>${destination.search}</b><span>Search area</span></div><div class="destination-fact"><b>Plan ahead</b><span>Check local conditions</span></div>`;
  const route =
    typeof routes !== "undefined"
      ? routes.find((r) => r.to === destination.title)
      : null;
  const from = route?.from || "Kathmandu";
  const planUrl = `planner.html?destination=${encodeURIComponent(destination.title)}&from=${encodeURIComponent(from)}`;
  document.getElementById("planDestination").href = "planner.html";
  document.getElementById("planDestinationBottom").href = "planner.html";
  const prepareTrip = (event) => {
    event.preventDefault();
    const selectedRoute =
      typeof routes !== "undefined"
        ? routes.find((r) => r.to === destination.title)
        : null;
    localStorage.setItem(
      "gr_prefill",
      JSON.stringify({
        to: destination.title,
        from: selectedRoute?.from || "Kathmandu",
        km: selectedRoute?.km || 100,
      }),
    );
    location.href = "planner.html";
  };
  document
    .getElementById("planDestination")
    .addEventListener("click", prepareTrip);
  document
    .getElementById("planDestinationBottom")
    .addEventListener("click", prepareTrip);
  loadDestinationPhotos();
  initDestinationMap();
  document
    .getElementById("closeLightbox")
    .addEventListener("click", closeLightbox);
  document.getElementById("photoLightbox").addEventListener("click", (e) => {
    if (e.target.id === "photoLightbox") closeLightbox();
  });
  document
    .getElementById("prevPhoto")
    .addEventListener("click", () => movePhoto(-1));
  document
    .getElementById("nextPhoto")
    .addEventListener("click", () => movePhoto(1));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") movePhoto(-1);
    if (e.key === "ArrowRight") movePhoto(1);
  });
}
function escapeHTML(s) {
  return String(s).replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
}
async function loadDestinationPhotos() {
  const status = document.getElementById("photoStatus"),
    grid = document.getElementById("photoGrid"),
    count = document.getElementById("photoCount");
  try {
    const query = encodeURIComponent(`${destination.search} landscape`);
    const url = `https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrsearch=${query}&gsrnamespace=6&gsrlimit=16&prop=imageinfo&iiprop=url|extmetadata&iiurlwidth=1000&format=json&origin=*`;
    const response = await fetch(url);
    if (!response.ok) throw new Error("Photo service unavailable");
    const data = await response.json();
    const pages = Object.values(data.query?.pages || {});
    galleryItems = pages
      .map((p) => ({
        title: p.title,
        src: p.imageinfo?.[0]?.thumburl || p.imageinfo?.[0]?.url,
        source:
          p.imageinfo?.[0]?.descriptionurl ||
          `https://commons.wikimedia.org/wiki/${encodeURIComponent(p.title.replaceAll(" ", "_"))}`,
      }))
      .filter((x) => x.src);
    if (!galleryItems.length) throw new Error("No photographs were found");
    count.textContent = `${galleryItems.length} photos`;
    document.getElementById("destinationHero").style.backgroundImage =
      `linear-gradient(90deg,#101112f2 0%,#101112b8 55%,#10111230 100%),url("${galleryItems[0].src}")`;
    status.textContent =
      "Select any photograph to view it in full size. Open the source link to see its author and licence.";
    grid.innerHTML = galleryItems
      .map(
        (photo, i) =>
          `<button class="gallery-photo" type="button" data-photo="${i}" aria-label="View photo ${i + 1}"><img loading="lazy" src="${photo.src}" alt="${escapeHTML(destination.title)} photograph ${i + 1}"><span>View photo ↗</span></button>`,
      )
      .join("");
    grid
      .querySelectorAll("[data-photo]")
      .forEach((btn) =>
        btn.addEventListener("click", () =>
          openLightbox(Number(btn.dataset.photo)),
        ),
      );
  } catch (error) {
    count.textContent = "Photos unavailable";
    status.textContent =
      "We couldn't load destination photographs right now. Check your internet connection and try refreshing this page.";
    grid.innerHTML = "";
  }
}
function openLightbox(index) {
  if (!galleryItems.length) return;
  galleryIndex = (index + galleryItems.length) % galleryItems.length;
  const photo = galleryItems[galleryIndex],
    box = document.getElementById("photoLightbox");
  document.getElementById("lightboxImage").src = photo.src;
  document.getElementById("lightboxImage").alt =
    `${destination.title} photograph`;
  document.getElementById("lightboxSource").href = photo.source;
  box.classList.add("show");
  box.setAttribute("aria-hidden", "false");
}
function movePhoto(direction) {
  if (document.getElementById("photoLightbox").classList.contains("show"))
    openLightbox(galleryIndex + direction);
}
function closeLightbox() {
  const box = document.getElementById("photoLightbox");
  box.classList.remove("show");
  box.setAttribute("aria-hidden", "true");
}
function initDestinationMap() {
  const el = document.getElementById("destinationMap");
  if (!window.L) {
    el.innerHTML =
      '<p class="notice">Map could not load. Check your internet connection.</p>';
    return;
  }
  const map = L.map("destinationMap").setView(destination.coords, 9);
  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 18,
    attribution: "&copy; OpenStreetMap",
  }).addTo(map);
  L.marker(destination.coords)
    .addTo(map)
    .bindPopup(`<b>${escapeHTML(destination.title)}</b>`)
    .openPopup();
}
document.addEventListener("DOMContentLoaded", initDestinationPage);
