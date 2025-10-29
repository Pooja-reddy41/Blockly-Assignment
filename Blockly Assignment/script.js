let map = L.map("map").setView([17.385044, 78.486671], 17);

// Load map tiles
L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  attribution: "&copy; OpenStreetMap contributors"
}).addTo(map);

let route = [];
let marker;
let polyline;
let index = 0;
let interval;
let isPlaying = false;

async function loadRoute() {
  const response = await fetch("dummy-route.json");
  route = await response.json();

  polyline = L.polyline(route.map(p => [p.latitude, p.longitude]), {
    color: "blue",
    weight: 3
  }).addTo(map);

  marker = L.marker([route[0].latitude, route[0].longitude]).addTo(map);
  map.fitBounds(polyline.getBounds());
}

function updateMarker() {
  if (index >= route.length) {
    clearInterval(interval);
    isPlaying = false;
    return;
  }

  const point = route[index];
  marker.setLatLng([point.latitude, point.longitude]);

  polyline.addLatLng([point.latitude, point.longitude]);
  document.getElementById("info").textContent = `Lat: ${point.latitude.toFixed(6)}, Lng: ${point.longitude.toFixed(6)}, Time: ${point.timestamp}`;

  index++;
}

document.getElementById("playBtn").addEventListener("click", () => {
  if (!isPlaying) {
    isPlaying = true;
    interval = setInterval(updateMarker, 1000);
  }
});

document.getElementById("pauseBtn").addEventListener("click", () => {
  isPlaying = false;
  clearInterval(interval);
});

loadRoute();