const $ = (id) => document.getElementById(id),
  read = (k, d = []) => {
    try {
      return JSON.parse(localStorage.getItem("gr_" + k)) ?? d;
    } catch {
      return d;
    }
  },
  save = (k, v) => localStorage.setItem("gr_" + k, JSON.stringify(v)),
  uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
  money = (n) => "Rs. " + Math.round(Number(n) || 0).toLocaleString("en-IN");
function toast(msg) {
  let t = document.createElement("div");
  t.className = "toast";
  t.textContent = msg;
  document.body.append(t);
  setTimeout(() => t.remove(), 2600);
}
function esc(s = "") {
  return String(s).replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
}
function confirmDelete(msg) {
  return window.confirm(msg);
}
$("menuToggle")?.addEventListener("click", () =>
  $("navlinks").classList.toggle("open"),
);
const routes = [
  {
    name: "Kathmandu – Pokhara",
    from: "Kathmandu",
    to: "Pokhara",
    coords: [
      [27.7172, 85.324],
      [27.7, 85.43],
      [27.8, 84.7],
      [28.2096, 83.9856],
    ],
    km: 200,
    hours: "6–8 hrs",
    level: "Moderate",
    type: "Classic",
    fuel: 1000,
    desc: "A classic ride through river valleys, hills and the gateway to the Annapurnas.",
    highlights: "Trishuli River · Bandipur turnoff · Phewa Lake",
    img: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=900",
  },
  {
    name: "Kathmandu – Mustang",
    from: "Kathmandu",
    to: "Mustang",
    coords: [
      [27.7172, 85.324],
      [27.7, 84.4],
      [28.27, 83.6],
      [28.78, 83.73],
    ],
    km: 390,
    hours: "2–3 days",
    level: "Challenging",
    type: "Mountain",
    fuel: 1950,
    desc: "A dramatic journey towards the dry trans-Himalayan landscapes of Mustang.",
    highlights: "Beni · Jomsom · Kali Gandaki · Kagbeni",
    img: "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=900",
  },
  {
    name: "Kathmandu – Manang",
    from: "Kathmandu",
    to: "Manang",
    coords: [
      [27.7172, 85.324],
      [27.9, 84.4],
      [28.23, 84.38],
      [28.6667, 84.0167],
    ],
    km: 230,
    hours: "2–3 days",
    level: "Challenging",
    type: "Mountain",
    fuel: 1150,
    desc: "Wind through the Marsyangdi valley towards high mountain settlements.",
    highlights: "Besisahar · Chame · Pisang · Manang",
    img: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=900",
  },
  {
    name: "Kathmandu – Kalinchowk",
    from: "Kathmandu",
    to: "Kalinchowk",
    coords: [
      [27.7172, 85.324],
      [27.67, 86.03],
      [27.69, 86.05],
    ],
    km: 150,
    hours: "5–7 hrs",
    level: "Moderate",
    type: "Mountain",
    fuel: 750,
    desc: "A short highland escape with sweeping views and cool mountain air.",
    highlights: "Charikot · Kuri Village · Kalinchowk Bhagwati",
    img: "https://images.unsplash.com/photo-1464278533981-50106e6176b1?w=900",
  },
  {
    name: "Kathmandu – Sailung",
    from: "Kathmandu",
    to: "Sailung",
    coords: [
      [27.7172, 85.324],
      [27.6, 86.0],
      [27.55, 86.18],
    ],
    km: 125,
    hours: "5–6 hrs",
    level: "Moderate",
    type: "Mountain",
    fuel: 625,
    desc: "Ride towards rolling green hills and a wide Himalayan panorama.",
    highlights: "Mude · Sailung viewpoint · Hilltop trails",
    img: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=900",
  },
  {
    name: "Kathmandu – Lumbini",
    from: "Kathmandu",
    to: "Lumbini",
    coords: [
      [27.7172, 85.324],
      [27.8, 84.4],
      [27.7, 83.45],
      [27.4698, 83.275],
    ],
    km: 280,
    hours: "7–9 hrs",
    level: "Moderate",
    type: "Culture",
    fuel: 1400,
    desc: "A longer lowland ride to the birthplace of Gautama Buddha.",
    highlights: "Mugling · Butwal · Sacred Garden",
    img: "https://images.unsplash.com/photo-1548013146-72479768bada?w=900",
  },
  {
    name: "Kathmandu – Ilam",
    from: "Kathmandu",
    to: "Ilam",
    coords: [
      [27.7172, 85.324],
      [26.8, 87.28],
      [26.65, 88.0],
      [26.91, 87.93],
    ],
    km: 600,
    hours: "2 days",
    level: "Challenging",
    type: "Classic",
    fuel: 3000,
    desc: "A long eastern journey through changing landscapes and tea country.",
    highlights: "Dharan · Birtamod · Kanyam tea gardens",
    img: "https://images.unsplash.com/photo-1500534623283-312aade485b7?w=900",
  },
  {
    name: "Pokhara – Muktinath",
    from: "Pokhara",
    to: "Muktinath",
    coords: [
      [28.2096, 83.9856],
      [28.5, 83.65],
      [28.78, 83.73],
      [28.817, 83.871],
    ],
    km: 175,
    hours: "1–2 days",
    level: "Challenging",
    type: "Mountain",
    fuel: 875,
    desc: "An iconic high-altitude ride through the Kali Gandaki corridor.",
    highlights: "Tatopani · Marpha · Jomsom · Muktinath",
    img: "https://images.unsplash.com/photo-1464278533981-50106e6176b1?w=900",
  },
];
const bikes = () => read("bikes"),
  trips = () => read("trips");
function routeCards(list) {
  return list
    .map(
      (r) =>
        `<article class="card route-card"><div class="destination-img" style="background-image:url('${r.img}')"></div><div class="card-pad"><span class="tag">${r.level} · ${r.type}</span><h3>${r.to}</h3><p>${r.desc}</p><div class="route-meta"><span>↔ ${r.km} km</span><span>◷ ${r.hours}</span><span>⛽ ${money(r.fuel)}</span></div><small class="muted">Highlights: ${r.highlights}</small><div class="actions" style="margin-top:17px"><a class="btn small" href="destination.html?place=${encodeURIComponent(r.to)}">Explore destination</a><button class="small secondary" onclick="showRouteOnMap(${routes.indexOf(r)})">Show on map</button><button class="small secondary" onclick="useRoute(${routes.indexOf(r)})">Plan trip</button></div></div></article>`,
    )
    .join("");
}
window.useRoute = (i) => {
  let r = routes[i];
  localStorage.setItem("gr_prefill", JSON.stringify(r));
  location.href = "planner.html";
};
let routeMap, routeLayer, markerLayer;
function showRouteOnMap(index) {
  let r = routes[index];
  if (!routeMap || !r) return;
  routeLayer.clearLayers();
  let line = L.polyline(r.coords, {
    color: "#f28a35",
    weight: 5,
    opacity: 0.9,
    dashArray: "9 8",
  }).addTo(routeLayer);
  r.coords.forEach((point, i) =>
    L.circleMarker(point, {
      radius: i === 0 || i === r.coords.length - 1 ? 8 : 5,
      color: "#17191b",
      weight: 2,
      fillColor: "#f28a35",
      fillOpacity: 1,
    })
      .bindPopup(
        `<b>${i === 0 ? r.from : i === r.coords.length - 1 ? r.to : "Route checkpoint"}</b>`,
      )
      .addTo(routeLayer),
  );
  routeMap.fitBounds(line.getBounds(), { padding: [35, 35] });
  toast("Showing " + r.name + " on the map");
}
function initNepalMap() {
  if (!window.L || !$("nepalMap")) {
    $("nepalMap").innerHTML =
      '<div class="empty">Map library could not load. Check your internet connection and refresh.</div>';
    return;
  }
  routeMap = L.map("nepalMap").setView([28.25, 84.1], 7);
  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 18,
    attribution:
      '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
  }).addTo(routeMap);
  routeLayer = L.layerGroup().addTo(routeMap);
  markerLayer = L.layerGroup().addTo(routeMap);
  window.routeMap = routeMap;
  window.routeLayer = routeLayer;
  routes.forEach((r, i) => {
    let end = r.coords[r.coords.length - 1];
    let marker = L.marker(end).addTo(markerLayer);
    marker.bindPopup(
      `<div class="map-popup-title">${esc(r.to)}</div><div class="map-popup-meta">${esc(r.name)} · ${r.km} km · ${esc(r.level)}</div><a class="map-popup-btn" href="#" onclick="showRouteOnMap(${i});return false">Show route</a> <a class="map-popup-btn" href="#" onclick="useRoute(${i});return false">Plan ride</a>`,
    );
  });
  L.control.scale({ imperial: false }).addTo(routeMap);
  setTimeout(() => routeMap.invalidateSize(), 250);
}
function initRoutes() {
  initNepalMap();
  let filter = "All";
  const render = () => {
    let q = $("routeSearch").value.toLowerCase();
    let arr = routes.filter(
      (r) =>
        (filter === "All" ||
          (filter === "Mountain"
            ? r.type === "Mountain"
            : r.level === filter)) &&
        (r.name + " " + r.desc + " " + r.highlights).toLowerCase().includes(q),
    );
    $("routeGrid").innerHTML = arr.length
      ? routeCards(arr)
      : '<div class="empty"><b>No routes found</b>Try another search or filter.</div>';
  };
  $("routeFilters").onclick = (e) => {
    let b = e.target.closest("[data-filter]");
    if (!b) return;
    filter = b.dataset.filter;
    document
      .querySelectorAll(".chip")
      .forEach((x) => x.classList.toggle("active", x === b));
    render();
  };
  $("routeSearch").oninput = render;
  render();
}
window.showRouteOnMap = showRouteOnMap;
function bikeOptions(selectId, selected = "") {
  let el = $(selectId);
  if (!el) return;
  el.innerHTML =
    '<option value="">' +
    (bikes().length
      ? "Choose a saved vehicle"
      : "Add a vehicle in Motorcycle Garage first") +
    "</option>" +
    bikes()
      .map(
        (b) =>
          `<option value="${b.id}" ${b.id === selected ? "selected" : ""}>${esc(b.name)} — ${esc(b.model)} (${esc(b.cc)})</option>`,
      )
      .join("");
}
function renderTrips() {
  let list = trips();
  $("tripCount") && ($("tripCount").textContent = list.length + " trips");
  if ($("tripList"))
    $("tripList").innerHTML = list.length
      ? list
          .map(
            (t) =>
              `<article class="card card-pad"><span class="tag">${esc(t.departure || "Date not set")}</span><h3>${esc(t.name)}</h3><p>${esc(t.start)} → ${esc(t.destination)}</p><div class="route-meta"><span>↔ ${t.distance} km</span><span>🏍 ${esc(t.bikeName || "Bike not selected")}</span></div><p>${esc(t.notes || "No notes added.")}</p><div class="actions"><button class="small" onclick="editTrip('${t.id}')">Edit</button><button class="small secondary" onclick="deleteTrip('${t.id}')">Delete</button></div></article>`,
          )
          .join("")
      : '<div class="empty"><b>No trips planned yet</b>Create your first ride using the form.</div>';
}
window.deleteTrip = (id) => {
  if (confirmDelete("Delete this trip?")) {
    save(
      "trips",
      trips().filter((t) => t.id !== id),
    );
    renderTrips();
    toast("Trip deleted");
  }
};
window.editTrip = (id) => {
  let t = trips().find((x) => x.id === id);
  if (!t) return;
  [
    "id",
    "name",
    "start",
    "destination",
    "departure",
    "return",
    "distance",
    "stops",
    "notes",
  ].forEach((k) => {
    let el = $("trip" + k[0].toUpperCase() + k.slice(1));
    if (el) el.value = t[k] || "";
  });
  $("tripBike").value = t.bikeId || "";
  $("plannerFormTitle").textContent = "Edit trip";
  window.scrollTo({ top: 0, behavior: "smooth" });
};
function initPlanner() {
  bikeOptions("tripBike");
  let pre = localStorage.getItem("gr_prefill");
  if (pre) {
    let r = JSON.parse(pre);
    $("tripName").value = r.to + " ride";
    $("tripStart").value = r.from;
    $("tripDestination").value = r.to;
    $("tripDistance").value = r.km;
    localStorage.removeItem("gr_prefill");
  }
  const estimate = () => {
    let b = bikes().find((x) => x.id === $("tripBike").value),
      km = +$("tripDistance").value || 0;
    let cost = b
      ? (km / b.mileage) * +(read("profile", { fuel: 170 }).fuel || 170)
      : 0;
    $("plannerFuel").textContent = money(cost);
    $("plannerFuelDetail").textContent = b
      ? `${(km / b.mileage).toFixed(1)} litres at estimated fuel rate`
      : "Choose a motorcycle to calculate fuel.";
  };
  $("tripBike").onchange = estimate;
  $("tripDistance").oninput = estimate;
  $("tripForm").onsubmit = (e) => {
    e.preventDefault();
    let id = $("tripId").value || uid(),
      b = bikes().find((x) => x.id === $("tripBike").value),
      all = trips().filter((t) => t.id !== id);
    all.unshift({
      id,
      name: $("tripName").value.trim(),
      bikeId: b?.id || "",
      bikeName: b?.name || "",
      start: $("tripStart").value.trim(),
      destination: $("tripDestination").value.trim(),
      departure: $("tripDeparture").value,
      return: $("tripReturn").value,
      distance: +$("tripDistance").value,
      stops: $("tripStops").value,
      notes: $("tripNotes").value,
      budget: 0,
      updated: new Date().toISOString(),
    });
    save("trips", all);
    $("tripForm").reset();
    $("tripId").value = "";
    $("plannerFormTitle").textContent = "Create a trip";
    estimate();
    renderTrips();
    toast("Trip saved successfully");
  };
  $("tripCancel").onclick = () => {
    $("tripForm").reset();
    $("tripId").value = "";
    $("plannerFormTitle").textContent = "Create a trip";
    estimate();
  };
  renderTrips();
  estimate();
}
function calculateFuel() {
  let km = +$("fuelDistance").value || 0;
  if ($("returnTrip").checked) km *= 2;
  let mileage = +$("fuelMileage").value || 1,
    price = +$("fuelPrice").value || 0,
    litres = km / mileage;
  $("fuelCost").textContent = money(litres * price);
  $("fuelLitres").textContent = litres.toFixed(2) + " L";
  $("fuelKm").textContent = km + " km";
  $("fuelRate").textContent = money(price) + "/L";
}
function initFuel() {
  let p = read("profile", { fuel: 170 });
  $("fuelPrice").value = p.fuel ?? 170;
  $("fuelForm").onsubmit = (e) => {
    e.preventDefault();
    calculateFuel();
  };
  $("fuelForm").oninput = calculateFuel;
  calculateFuel();
}
function initBudget() {
  let p = read("profile", { fuel: 170 });
  $("budgetTrip").innerHTML =
    '<option value="">Do not attach to a trip</option>' +
    trips()
      .map((t) => `<option value="${t.id}">${esc(t.name)}</option>`)
      .join("");
  const calc = () => {
    let ids = ["expFuel", "expStay", "expFood", "expMaintenance", "expMisc"],
      vals = ids.map((id) => Math.max(0, +$(id).value || 0)),
      total = vals.reduce((a, b) => a + b, 0);
    $("budgetTotal").textContent = money(total);
    let names = [
      "Fuel",
      "Accommodation",
      "Food",
      "Maintenance",
      "Miscellaneous",
    ];
    $("budgetBreakdown").innerHTML = names
      .map(
        (n, i) =>
          `<div class="list-row"><span>${n}</span><b>${money(vals[i])}</b></div>`,
      )
      .join("");
    $("budgetBar").style.width = "100%";
    return total;
  };
  document.querySelectorAll(".expense").forEach((x) => (x.oninput = calc));
  $("budgetForm").onsubmit = (e) => {
    e.preventDefault();
    let total = calc(),
      id = $("budgetTrip").value;
    if (id) {
      let list = trips().map((t) =>
        t.id === id ? { ...t, budget: total } : t,
      );
      save("trips", list);
    }
    save("lastBudget", {
      fuel: +$("expFuel").value,
      stay: +$("expStay").value,
      food: +$("expFood").value,
      maintenance: +$("expMaintenance").value,
      misc: +$("expMisc").value,
      total,
      tripId: id,
    });
    toast("Budget saved");
  };
  calc();
}
function initGarage() {
  const render = () => {
    $("bikeList").innerHTML = bikes().length
      ? bikes()
          .map(
            (b) =>
              `<article class="card card-pad" style="margin-bottom:12px"><span class="tag">${esc(b.type || "Motorcycle")} · ${esc(b.cc)}</span><h3>${esc(b.name)}</h3><p>${esc(b.model)}</p><div class="route-meta"><span>⛽ ${b.tank || "—"} L tank</span><span>↔ ${b.mileage} km/L</span><span>ODO ${b.odo || 0} km</span></div><div class="actions"><button class="small" onclick="editBike('${b.id}')">Edit</button><button class="small secondary" onclick="deleteBike('${b.id}')">Delete</button></div></article>`,
          )
          .join("")
      : '<div class="empty"><b>Your garage is empty</b>Add your motorcycle profile.</div>';
    bikeOptions("tripBike");
    bikeOptions("maintBike");
  };
  $("bikeForm").onsubmit = (e) => {
    e.preventDefault();
    let id = $("bikeId").value || uid(),
      b = {
        id,
        type: $("bikeType").value,
        name: $("bikeName").value,
        model: $("bikeModel").value,
        cc: $("bikeCC").value,
        tank: +$("bikeTank").value,
        mileage: +$("bikeMileage").value,
        odo: +$("bikeOdo").value,
      };
    save("bikes", [b, ...bikes().filter((x) => x.id !== id)]);
    $("bikeForm").reset();
    $("bikeId").value = "";
    render();
    toast("Motorcycle saved");
  };
  window.editBike = (id) => {
    let b = bikes().find((x) => x.id === id);
    $("bikeId").value = b.id;
    $("bikeType").value = b.type || "Motorcycle";
    $("bikeName").value = b.name;
    $("bikeModel").value = b.model;
    $("bikeCC").value = b.cc;
    $("bikeTank").value = b.tank;
    $("bikeMileage").value = b.mileage;
    $("bikeOdo").value = b.odo;
    $("bikeFormTitle").textContent = "Edit motorcycle";
  };
  window.deleteBike = (id) => {
    if (confirmDelete("Delete this motorcycle?")) {
      save(
        "bikes",
        bikes().filter((b) => b.id !== id),
      );
      render();
      toast("Motorcycle deleted");
    }
  };
  render();
}
function initMaintenance() {
  bikeOptions("maintBike");
  $("maintDate").value = new Date().toISOString().slice(0, 10);
  const render = () => {
    let a = read("maintenance");
    $("maintenanceList").innerHTML = a.length
      ? a
          .map(
            (m) =>
              `<div class="list-row"><div><b>${esc(m.type)}</b><div class="notice">${esc(m.bikeName)} · ${esc(m.date)} · ${m.odo} km</div><small class="muted">${esc(m.notes)}</small></div><button class="small secondary" onclick="deleteMaintenance('${m.id}')">Delete</button></div>`,
          )
          .join("")
      : '<div class="empty"><b>No service records</b>Your maintenance history will appear here.</div>';
  };
  $("maintenanceForm").onsubmit = (e) => {
    e.preventDefault();
    let b = bikes().find((x) => x.id === $("maintBike").value);
    let a = read("maintenance");
    a.unshift({
      id: uid(),
      bikeName: b?.name || "Unspecified motorcycle",
      type: $("maintType").value,
      date: $("maintDate").value,
      odo: +$("maintOdo").value,
      notes: $("maintNotes").value,
    });
    save("maintenance", a);
    $("maintenanceForm").reset();
    $("maintDate").value = new Date().toISOString().slice(0, 10);
    render();
    toast("Maintenance record saved");
  };
  window.deleteMaintenance = (id) => {
    if (confirmDelete("Delete this maintenance record?")) {
      save(
        "maintenance",
        read("maintenance").filter((x) => x.id !== id),
      );
      render();
    }
  };
  render();
}
const checkData = {
  "Riding gear": ["Helmet", "Riding jacket", "Gloves", "Riding pants", "Boots"],
  "Motorcycle essentials": [
    "Toolkit",
    "Tire repair kit",
    "Spare key",
    "Chain lubricant",
    "Documents",
  ],
  "Travel essentials": [
    "Water",
    "First aid kit",
    "Power bank",
    "Camera",
    "Offline maps",
  ],
};
function initChecklist() {
  let state = read("checklist", {});
  let root = $("checklistGroups");
  root.innerHTML = Object.entries(checkData)
    .map(
      ([g, items]) =>
        `<div class="check-group"><h4>${g}</h4>${items.map((item) => `<label class="check-item"><input type="checkbox" data-check="${esc(item)}" ${state[item] ? "checked" : ""}>${item}</label>`).join("")}</div>`,
    )
    .join("");
  const update = () => {
    let all = [...root.querySelectorAll("input")],
      done = all.filter((x) => x.checked).length,
      p = Math.round((done / all.length) * 100);
    $("checkProgress").style.width = p + "%";
    $("checkProgressText").textContent =
      `${done} of ${all.length} items complete · ${p}%`;
    save(
      "checklist",
      Object.fromEntries(all.map((x) => [x.dataset.check, x.checked])),
    );
  };
  root.onchange = update;
  $("resetChecklist").onclick = () => {
    if (confirmDelete("Reset all checklist items?")) {
      root.querySelectorAll("input").forEach((x) => (x.checked = false));
      update();
    }
  };
  update();
}
function initJournal() {
  const render = () => {
    let a = read("journal");
    $("journalList").innerHTML = a.length
      ? a
          .map(
            (j) =>
              `<article class="card card-pad" style="margin-bottom:14px"><span class="tag">${esc(j.date)} · ${esc(j.location)}</span><h3 style="margin-top:10px">${esc(j.title)}</h3><p>${esc(j.notes)}</p>${j.photo ? `<img class="photo" src="${j.photo}" alt="Trip photograph">` : ""}<div class="actions"><button class="small" onclick="editJournal('${j.id}')">Edit</button><button class="small secondary" onclick="deleteJournal('${j.id}')">Delete</button></div></article>`,
          )
          .join("")
      : '<div class="empty"><b>No memories yet</b>Your stories will live here.</div>';
  };
  $("journalForm").onsubmit = async (e) => {
    e.preventDefault();
    let file = $("journalPhoto").files[0],
      photo = file
        ? await new Promise((res, rej) => {
            let r = new FileReader();
            r.onload = () => res(r.result);
            r.onerror = rej;
            r.readAsDataURL(file);
          })
        : "",
      id = $("journalId").value || uid(),
      old = read("journal").find((x) => x.id === id);
    let j = {
      id,
      title: $("journalTitle").value,
      location: $("journalLocation").value,
      date: $("journalDate").value,
      notes: $("journalNotes").value,
      photo: photo || old?.photo || "",
    };
    save("journal", [j, ...read("journal").filter((x) => x.id !== id)]);
    $("journalForm").reset();
    $("journalId").value = "";
    render();
    toast("Journal entry saved");
  };
  window.editJournal = (id) => {
    let j = read("journal").find((x) => x.id === id);
    $("journalId").value = j.id;
    $("journalTitle").value = j.title;
    $("journalLocation").value = j.location;
    $("journalDate").value = j.date;
    $("journalNotes").value = j.notes;
    $("journalFormTitle").textContent = "Edit journal entry";
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  window.deleteJournal = (id) => {
    if (confirmDelete("Delete this journal entry?")) {
      save(
        "journal",
        read("journal").filter((x) => x.id !== id),
      );
      render();
    }
  };
  render();
}
function initSettings() {
  let p = read("profile", { name: "", home: "Kathmandu", fuel: 170 });
  $("profileName").value = p.name || "";
  $("profileHome").value = p.home || "";
  $("profileFuel").value = p.fuel ?? 170;
  $("profileForm").onsubmit = (e) => {
    e.preventDefault();
    save("profile", {
      name: $("profileName").value,
      home: $("profileHome").value,
      fuel: +$("profileFuel").value,
    });
    toast("Profile settings saved");
  };
  $("exportData").onclick = () => {
    let data = {
      trips: read("trips"),
      bikes: read("bikes"),
      maintenance: read("maintenance"),
      journal: read("journal"),
      checklist: read("checklist"),
      profile: read("profile"),
      lastBudget: read("lastBudget"),
    };
    let a = document.createElement("a"),
      url = URL.createObjectURL(
        new Blob([JSON.stringify(data, null, 2)], { type: "application/json" }),
      );
    a.href = url;
    a.download = "ghumtiride-backup.json";
    a.click();
    URL.revokeObjectURL(url);
  };
  $("resetData").onclick = () => {
    if (
      confirmDelete(
        "This will permanently delete all GhumtiRide data saved in this browser. Continue?",
      )
    ) {
      Object.keys(localStorage)
        .filter((k) => k.startsWith("gr_"))
        .forEach((k) => localStorage.removeItem(k));
      toast("Local data cleared");
      setTimeout(() => location.reload(), 700);
    }
  };
}
function initDashboard() {
  let p = read("profile", { name: "rider" }),
    t = trips(),
    b = read("lastBudget", { total: 0 }),
    km = t.reduce((s, x) => s + (+x.distance || 0), 0);
  $("dashboardStats").innerHTML = [
    ["Trips planned", t.length],
    ["Distance planned", km.toLocaleString() + " km"],
    ["Motorcycles", bikes().length],
    ["Last budget", money(b.total || 0)],
  ]
    .map(
      (x) =>
        `<div class="stat"><small>${x[0]}</small><strong>${x[1]}</strong><span class="muted">Your riding overview</span></div>`,
    )
    .join("");
  document.querySelector(".page-head h1").textContent =
    "Welcome back" + (p.name ? ", " + p.name : "") + ".";
  $("upcomingTrips").innerHTML = t.length
    ? t
        .slice(0, 3)
        .map(
          (x) =>
            `<article class="card card-pad"><span class="tag">${esc(x.departure || "Date not set")}</span><h3>${esc(x.name)}</h3><p>${esc(x.start)} → ${esc(x.destination)}</p><div class="route-meta"><span>↔ ${x.distance} km</span></div><a class="btn secondary small" href="planner.html">Manage trip</a></article>`,
        )
        .join("")
    : '<div class="empty"><b>Your first ride is waiting.</b>Create a trip to see your dashboard come to life.<a class="btn" href="planner.html">Plan a ride</a></div>';
}
const page = $("app")?.dataset.page;
(
  ({
    home: () => {},
    routes: initRoutes,
    planner: initPlanner,
    fuel: initFuel,
    budget: initBudget,
    garage: initGarage,
    maintenance: initMaintenance,
    checklist: initChecklist,
    journal: initJournal,
    settings: initSettings,
    dashboard: initDashboard,
  })[page] || (() => {})
)();

// test
