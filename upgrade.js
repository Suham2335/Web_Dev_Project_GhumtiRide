/* GhumtiRide map, itinerary and trip-cost upgrade */
(function () {
  const $ = (id) => document.getElementById(id);
  const read = (k, d = []) => {
    try {
      return JSON.parse(localStorage.getItem("gr_" + k)) ?? d;
    } catch {
      return d;
    }
  };
  const save = (k, v) => localStorage.setItem("gr_" + k, JSON.stringify(v));
  const money = (n) =>
    "Rs. " + Math.round(Number(n) || 0).toLocaleString("en-IN");
  const esc = (s) =>
    String(s ?? "").replace(
      /[&<>"']/g,
      (c) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[c],
    );
  const toast = (msg) => {
    if (window.toast) window.toast(msg);
    else alert(msg);
  };
  let pMap = null,
    pLayer = null,
    pMarkers = null,
    lastRoute = null;
  const geoCache = {};

  async function geocode(place) {
    const key = place.toLowerCase().trim();
    if (geoCache[key]) return geoCache[key];
    const response = await fetch(
      "https://nominatim.openstreetmap.org/search?format=jsonv2&limit=1&countrycodes=np&q=" +
        encodeURIComponent(place + ", Nepal"),
      { headers: { "Accept-Language": "en" } },
    );
    if (!response.ok)
      throw new Error("Location search is temporarily unavailable.");
    const rows = await response.json();
    if (!rows.length)
      throw new Error(
        "Could not find " +
          place +
          ". Try a nearby town or a more specific place.",
      );
    geoCache[key] = [Number(rows[0].lat), Number(rows[0].lon)];
    await new Promise((resolve) => setTimeout(resolve, 1050));
    return geoCache[key];
  }
  async function routeFor(places) {
    const points = [];
    for (const place of places) points.push(await geocode(place));
    const coordinates = points.map((p) => p[1] + "," + p[0]).join(";");
    const response = await fetch(
      "https://router.project-osrm.org/route/v1/driving/" +
        coordinates +
        "?overview=full&geometries=geojson&steps=true",
    );
    if (!response.ok)
      throw new Error("Road routing is unavailable right now. Please retry.");
    const result = await response.json();
    if (result.code !== "Ok" || !result.routes?.length)
      throw new Error("No road route was found for these stops.");
    return { route: result.routes[0], points };
  }
  function renderRoute(map, layer, places, result) {
    layer.clearLayers();
    const line = L.geoJSON(result.route.geometry, {
      style: { color: "#f28a35", weight: 6, opacity: 0.95 },
    }).addTo(layer);
    result.points.forEach((point, i) =>
      L.marker(point)
        .bindPopup("<b>" + esc(places[i]) + "</b>")
        .addTo(layer),
    );
    map.fitBounds(line.getBounds(), { padding: [35, 35] });
  }
  window.showRouteOnMap = async function (index) {
    const routeNames = [
      ["Kathmandu", "Pokhara"],
      ["Kathmandu", "Mustang"],
      ["Kathmandu", "Manang"],
      ["Kathmandu", "Kalinchowk"],
      ["Kathmandu", "Sailung"],
      ["Kathmandu", "Lumbini"],
      ["Kathmandu", "Ilam"],
      ["Pokhara", "Muktinath"],
    ];
    const places = routeNames[index];
    if (!places || !window.routeMap || !window.routeLayer) return;
    try {
      toast("Finding roads…");
      const result = await routeFor(places);
      renderRoute(window.routeMap, window.routeLayer, places, result);
      toast("Actual road route loaded.");
    } catch (e) {
      toast(e.message);
    }
  };

  // Replace route-page straight lines with routed roads and fetch destination-specific photographs.
  async function loadPhotos() {
    const cards = [...document.querySelectorAll(".route-card")];
    for (let i = 0; i < cards.length; i++) {
      const title = cards[i].querySelector("h3")?.textContent || "";
      const destination = title.split("–").pop().trim();
      try {
        const query = encodeURIComponent(
          "filetype:bitmap " + destination + " Nepal",
        );
        const url =
          "https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrsearch=" +
          query +
          "&gsrnamespace=6&gsrlimit=1&prop=imageinfo&iiprop=url&iiurlwidth=900&format=json&origin=*";
        const response = await fetch(url);
        const data = await response.json();
        const page = Object.values(data.query?.pages || {})[0];
        const image =
          page?.imageinfo?.[0]?.thumburl || page?.imageinfo?.[0]?.url;
        if (image) {
          const el = cards[i].querySelector(".destination-img");
          el.style.backgroundImage =
            'url("' + image.replace(/"/g, "%22") + '")';
          el.title = "Image: " + page.title + " — Wikimedia Commons";
        }
      } catch (e) {
        /* Keep existing destination image if Commons is unavailable. */
      }
      await new Promise((resolve) => setTimeout(resolve, 1100));
    }
  }
  if (document.body.contains($("nepalMap"))) {
    const old = window.initRoutes;
    // The original page has already drawn markers; clicking them now invokes the road router above.
    loadPhotos();
  }

  window.initPlanner = function () {
    const bikeSelect = $("tripBike");
    if (bikeSelect) {
      const bikes = read("bikes");
      bikeSelect.innerHTML =
        '<option value="">Choose a saved motorcycle</option>' +
        bikes
          .map(
            (b) =>
              '<option value="' +
              esc(b.id) +
              '">' +
              esc(b.name) +
              " — " +
              esc(b.model) +
              " (" +
              esc(b.cc) +
              ")</option>",
          )
          .join("");
    }
    if (window.L && $("plannerMap")) {
      if (!pMap) {
        pMap = L.map("plannerMap").setView([28.25, 84.1], 7);
        L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
          maxZoom: 18,
          attribution: "&copy; OpenStreetMap",
        }).addTo(pMap);
        pLayer = L.layerGroup().addTo(pMap);
        pMarkers = L.layerGroup().addTo(pMap);
      }
      setTimeout(() => pMap.invalidateSize(), 250);
    }
    const places = () =>
      [
        $("tripStart").value.trim(),
        ...$("tripStops")
          .value.split(",")
          .map((x) => x.trim())
          .filter(Boolean),
        $("tripDestination").value.trim(),
      ].filter(Boolean);
    const costs = () => {
      const bike = read("bikes").find((b) => b.id === $("tripBike").value);
      const oneWayKm = Number($("tripDistance").value) || 0;
      const km = oneWayKm * ($("tripRoundTrip").value === "yes" ? 2 : 1);
      const mileage = Number(bike?.mileage) || 0,
        price = Number($("tripFuelPrice").value) || 170;
      const litres = mileage ? km / mileage : 0,
        fuel = litres * price;
      const stay =
        Number($("tripStayNights").value || 0) *
        Number($("tripStayCost").value || 0);
      const food =
        Number($("tripFoodDays").value || 0) *
        Number($("tripFoodCost").value || 0);
      const other = Number($("tripOtherCost").value || 0),
        total = fuel + stay + food + other;
      $("plannerFuel").textContent = money(fuel);
      $("plannerFuelDetail").textContent = mileage
        ? litres.toFixed(1) +
          " litres · " +
          km.toFixed(1) +
          " km at " +
          money(price) +
          "/L"
        : "Choose a motorcycle with mileage saved in Garage.";
      $("plannerStayCost").textContent = money(stay);
      $("plannerFoodCost").textContent = money(food);
      $("plannerOtherCost").textContent = money(other);
      $("plannerTotalCost").textContent = money(total);
      return {
        fuel,
        litres,
        stay,
        food,
        other,
        total,
        price,
        mileage,
        stayNights: Number($("tripStayNights").value || 0),
        stayPerNight: Number($("tripStayCost").value || 0),
        foodDays: Number($("tripFoodDays").value || 0),
        foodPerDay: Number($("tripFoodCost").value || 0),
      };
    };
    [
      "tripBike",
      "tripDistance",
      "tripRoundTrip",
      "tripFuelPrice",
      "tripStayNights",
      "tripStayCost",
      "tripFoodDays",
      "tripFoodCost",
      "tripOtherCost",
    ].forEach((id) => $(id)?.addEventListener("input", costs));
    $("tripBike")?.addEventListener("change", costs);
    $("calculateRoadRoute").onclick = async () => {
      try {
        const list = places();
        if (list.length < 2)
          throw new Error("Enter a starting location and destination first.");
        $("calculateRoadRoute").disabled = true;
        $("calculateRoadRoute").textContent = "Finding road…";
        const result = await routeFor(list);
        renderRoute(pMap, pLayer, list, result);
        lastRoute = { ...result, places: list };
        $("tripDistance").value = (result.route.distance / 1000).toFixed(1);
        $("routeDuration").textContent =
          "Approx. " +
          (result.route.duration / 3600).toFixed(1) +
          " hours riding time, excluding stops.";
        $("routeStatus").textContent =
          "Road-following route found via OpenStreetMap routing data.";
        costs();
        toast("Road route and distance calculated.");
      } catch (e) {
        $("routeStatus").textContent = e.message;
        toast(e.message);
      } finally {
        $("calculateRoadRoute").disabled = false;
        $("calculateRoadRoute").textContent = "Find actual road route";
      }
    };
    $("tripForm").onsubmit = (e) => {
      e.preventDefault();
      const all = read("trips"),
        id = $("tripId").value || Date.now().toString(36),
        bike = read("bikes").find((b) => b.id === $("tripBike").value),
        estimate = costs(),
        list = places();
      const trip = {
        id,
        name: $("tripName").value.trim(),
        bikeId: bike?.id || "",
        bikeName: bike?.name || "",
        start: $("tripStart").value.trim(),
        destination: $("tripDestination").value.trim(),
        departure: $("tripDeparture").value,
        return: $("tripReturn").value,
        distance: Number($("tripDistance").value),
        roundTrip: $("tripRoundTrip").value === "yes",
        stops: $("tripStops").value,
        places: list,
        notes: $("tripNotes").value,
        estimate,
        budget: estimate.total,
        routeDuration: lastRoute?.route.duration || 0,
        routeGeometry: lastRoute?.route.geometry || null,
        updated: new Date().toISOString(),
      };
      save("trips", [trip, ...all.filter((t) => t.id !== id)]);
      $("tripForm").reset();
      $("tripId").value = "";
      lastRoute = null;
      if (pLayer) pLayer.clearLayers();
      $("routeStatus").textContent =
        "Trip saved. Recalculate the route to preview it again.";
      costs();
      renderSavedTrips();
      toast("Trip, itinerary and full estimate saved.");
    };
    $("tripCancel").onclick = () => {
      $("tripForm").reset();
      $("tripId").value = "";
      lastRoute = null;
      if (pLayer) pLayer.clearLayers();
      $("routeStatus").textContent =
        "Enter your locations and find the road route.";
      costs();
    };
    renderSavedTrips();
    costs();
  };
  function renderSavedTrips() {
    if (!$("tripList")) return;
    const list = read("trips");
    $("tripCount").textContent = list.length + " trips";
    $("tripList").innerHTML = list.length
      ? list
          .map(
            (t) =>
              '<article class="card card-pad"><span class="tag">' +
              esc(t.departure || "Date not set") +
              "</span><h3>" +
              esc(t.name) +
              "</h3><p>" +
              esc(t.start) +
              " → " +
              esc(t.destination) +
              '</p><div class="route-meta"><span>↔ ' +
              Number(t.distance || 0).toFixed(1) +
              " km</span><span>🏍 " +
              esc(t.bikeName || "No motorcycle") +
              '</span></div><div class="list-row"><span>Fuel</span><b>' +
              money(t.estimate?.fuel || 0) +
              '</b></div><div class="list-row"><span>Accommodation</span><b>' +
              money(t.estimate?.stay || 0) +
              '</b></div><div class="list-row"><span>Food</span><b>' +
              money(t.estimate?.food || 0) +
              '</b></div><div class="list-row"><span>Other</span><b>' +
              money(t.estimate?.other || 0) +
              '</b></div><div class="list-row"><b>Estimated total</b><b>' +
              money(t.estimate?.total ?? t.budget ?? 0) +
              "</b></div><p><b>Stops:</b> " +
              esc(t.stops || "None") +
              "</p><p>" +
              esc(t.notes || "") +
              '</p><div class="actions"><button class="small" onclick="window.loadTripForEdit(\'' +
              t.id +
              '\')">Edit</button><button class="small secondary" onclick="window.removeSavedTrip(\'' +
              t.id +
              "')\">Delete</button></div></article>",
          )
          .join("")
      : '<div class="empty"><b>No trips planned yet</b>Create your first itinerary above.</div>';
  }
  window.removeSavedTrip = (id) => {
    if (confirm("Delete this trip?")) {
      save(
        "trips",
        read("trips").filter((t) => t.id !== id),
      );
      renderSavedTrips();
    }
  };
  window.loadTripForEdit = (id) => {
    const t = read("trips").find((x) => x.id === id);
    if (!t) return;
    [
      "name",
      "start",
      "destination",
      "departure",
      "return",
      "distance",
      "stops",
      "notes",
    ].forEach((k) => {
      const el = $("trip" + k[0].toUpperCase() + k.slice(1));
      if (el) el.value = t[k] || "";
    });
    $("tripId").value = t.id;
    $("tripBike").value = t.bikeId || "";
    $("tripRoundTrip").value = t.roundTrip ? "yes" : "no";
    $("tripFuelPrice").value = t.estimate?.price || 170;
    $("tripStayNights").value = t.estimate?.stayNights || 0;
    $("tripStayCost").value = t.estimate?.stayPerNight || 0;
    $("tripFoodDays").value = t.estimate?.foodDays || 0;
    $("tripFoodCost").value = t.estimate?.foodPerDay || 0;
    $("tripOtherCost").value = t.estimate?.other || 0;
    $("plannerFormTitle").textContent = "Edit trip";
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  // Replace initializer after the original script has completed its first page setup.
  if ($("tripForm")) window.initPlanner();
})();
