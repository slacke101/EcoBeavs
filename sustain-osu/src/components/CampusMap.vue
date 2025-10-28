<script setup>
import {
  LMap,
  LImageOverlay,
  LTileLayer,
  LMarker,
  LPolyline,
  LPopup,
  LCircleMarker,
  LTooltip,
  LGeoJson,
} from "@vue-leaflet/vue-leaflet";
import { ref, onMounted, nextTick, computed, reactive } from "vue";
import { useOsuData } from "../composables/useOsuData.js";
import { Icon } from "leaflet";
import axios from "axios";
import { useBusRoutes } from "../composables/useBusRoutes.js";
import ctsRoutes from "../assets/ctsRoutes.json";
import { useWatershed } from "../composables/useWatershed.js";
import ecoregions from "../assets/ecoregions.json";// Campus bounds expanded west
const bounds = [
  [44.575, -123.3],
  [44.55, -123.24],
];
const center = [
  (bounds[0][0] + bounds[1][0]) / 2,
  (bounds[0][1] + bounds[1][1]) / 2,
];
const aqi = ref(null);
async function fetchAqi() {
  try {
    const { data } = await axios.get(
      "https://air-quality-api.open-meteo.com/v1/air-quality?latitude=44.5646&longitude=-123.2620&hourly=us_aqi&timezone=UTC&forecast_days=1"
    );
    aqi.value = data?.hourly?.us_aqi?.[0] ?? null;
  } catch {}
}
const mapEl = ref(null);

onMounted(async () => {
  // Fetch AQI then ensure map tiles resize correctly when the component is shown
  await fetchAqi();
  nextTick(() => {
    // vue-leaflet exposes the underlying Leaflet map instance as leafletObject
    mapEl.value?.leafletObject?.invalidateSize();
  });
});
// Choose marker color by AQI
const markerColor = () => {
  if (aqi.value === null) return "gray";
  if (aqi.value <= 50) return "green";
  if (aqi.value <= 100) return "yellow";
  if (aqi.value <= 150) return "orange";
  return "red";
};
const sensorPos = [44.5646, -123.262];

// Add filters
const filters = ref({ type: "", isOpen: "" });
const { routes, locations, loading: osuLoading } = useOsuData(filters);

const bldgIcon = new Icon({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

const customIcon = computed(
  () =>
    new Icon({
      iconUrl: `https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/marker-icon-${markerColor()}.png`,
      iconSize: [25, 41],
      iconAnchor: [12, 41],
      popupAnchor: [1, -34],
      shadowUrl:
        "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
    })
);
const legendOpen = ref(false);

const visibleCts = reactive({});
ctsRoutes.forEach((r) => (visibleCts[r.id] = false)); // default hidden

const activeCtsRoutes = computed(() => ctsRoutes.filter((r) => visibleCts[r.id]));
const activeRoute = ref(null); // currently selected CTS route id
const selectedRoute = computed(() => ctsRoutes.find((r) => r.id === activeRoute.value));

const { geojson: watershed, fetchWatershed, fetchByLatLon } = useWatershed();

function promptWatershed() {
  const id = prompt("Enter NHDPlus COMID to delineate upstream watershed:");
  if (id) fetchWatershed(id.trim());
}

const selectingWatershed = ref(false);
function startWatershed() { selectingWatershed.value = true; }
function exitWatershed() { selectingWatershed.value = false; }
function handleMapClick(e) {
  if (selectingWatershed.value) {
    fetchByLatLon(e.latlng.lat, e.latlng.lng);
    selectingWatershed.value = false;
  }
}
const showEco = ref(false);
function ecoStyle() {
  return { color: "#777", weight: 1, fillColor: "#b0e0ff", fillOpacity: 0.25 };
}
const baseUrl = "https://b2g6tq7cpax2zq6u3ngemubdki0shark.lambda-url.us-west-2.on.aws";
ctsRoutes.forEach(async (r) => {
  if (r.km) {
    try {
      const res = await fetch(`${baseUrl}/busco2?km=${r.km}`);
      if (res.ok) {
        const json = await res.json();
        r.co2 = json.co2e;
      }
    } catch {}
  }
});
</script>

<template>
  <LMap
    ref="mapEl"
    :zoom="15"
    :center="center"
    :style="{ height: '450px' }"
    class="rounded-xl overflow-hidden"
    @click="handleMapClick"
  >
    <LTileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
    <LImageOverlay url="/osumap.png" :bounds="bounds" :opacity="0.85" />
    <LMarker :lat-lng="sensorPos" :icon="customIcon" />
    <!-- Beaver Bus Routes -->
    <LPolyline
      v-for="route in routes"
      :key="route.id"
      :lat-lngs="route.path"
      :color="route.color"
      :weight="4"
      :opacity="0.7"
      :interactive="false"
    />
    <!-- CTS Routes -->
    <LPolyline
      v-for="cr in ctsRoutes"
      :key="'cts-' + cr.id"
      :lat-lngs="cr.path"
      :color="cr.color"
      :weight="3"
      :opacity="0.6"
      dash-array="6 8"
      @click="activeRoute = cr.id"
    >
      <LTooltip>{{ cr.name }}</LTooltip>
      <span v-if="cr.co2" class="text-[10px] text-slate-500">· {{ cr.co2.toFixed(1) }} kg CO₂</span>
    </LPolyline>

    <!-- Building markers -->
    <LMarker
      v-for="loc in locations"
      :key="loc.id"
      :lat-lng="[loc.lat, loc.lon]"
      :icon="bldgIcon"
    >
      <LPopup maxWidth="260">
        <div class="space-y-1">
          <h3 class="font-semibold text-sm">{{ loc.name }}</h3>
          <p v-if="loc.abbreviation" class="text-xs text-gray-500">
            ({{ loc.abbreviation }})
          </p>
          <p v-if="loc.address" class="text-xs">{{ loc.address }}</p>
          <p v-if="loc.openHours" class="text-xs text-green-700">
            Open today: {{ loc.openHours }}
          </p>
          <a
            v-if="loc.website"
            :href="loc.website"
            target="_blank"
            class="text-blue-600 text-xs underline"
            >Website</a
          >
        </div>
      </LPopup>
    </LMarker>
    <!-- CTS Stops -->
    <template v-if="selectedRoute">
      <LCircleMarker
        v-for="s in selectedRoute.stops"
        :key="'stop-'+s.id"
        :lat-lng="[s.lat, s.lon]"
        :radius="4"
        :color="selectedRoute.color"
        :fillColor="selectedRoute.color"
        :fillOpacity="1"
      >
        <LTooltip>{{ s.name }}</LTooltip>
      </LCircleMarker>
    </template>
    <div class="absolute top-2 right-2 bg-white/80 backdrop-blur p-2 rounded shadow text-xs space-x-2 z-[1000]">
      <label>
        Type:
        <select v-model="filters.type" class="border text-xs">
          <option value="">All</option>
          <option value="building">Building</option>
          <option value="dining">Dining</option>
          <option value="parking">Parking</option>
          <option value="cultural-center">Cultural</option>
        </select>
      </label>
      <label class="ml-2">
        <input type="checkbox" v-model="filters.isOpen" true-value="true" false-value="" />
        Open only
      </label>
    </div>
    <div class="absolute bottom-2 right-2 text-xs z-[1000] select-none">
      <button
        @click="legendOpen = !legendOpen"
        class="bg-white/80 backdrop-blur px-2 py-1 rounded shadow"
      >
        {{ legendOpen ? 'Hide' : 'Show' }} Legend
      </button>
      <div
        v-if="legendOpen"
        class="mt-1 bg-white/90 backdrop-blur p-2 rounded shadow max-h-52 overflow-auto space-y-1"
      >
        <p class="font-semibold mb-1">Beaver Bus</p>
        <div v-for="r in routes" :key="'leg-bus-'+r.id" class="flex items-center space-x-1">
          <span :style="{ background: r.color }" class="inline-block w-4 h-1"></span>
          <span>{{ r.name }}</span>
        </div>
        <p class="font-semibold mt-2 mb-1">CTS</p>
        <div v-for="cr in ctsRoutes" :key="'leg-cts-'+cr.id" class="flex items-center space-x-1 cursor-pointer" @click="activeRoute = cr.id">
          <span
            :style="{ background: cr.color, borderBottom: '2px dashed '+cr.color }"
            class="inline-block w-4 h-1"
          ></span>
          <span :class="activeRoute===cr.id ? 'font-semibold' : ''">{{ cr.name }}</span>
        </div>
      </div>
    </div>
    <button
      @click="selectingWatershed? exitWatershed() : startWatershed()"
      class="absolute bottom-2 left-2 bg-blue-600 text-white text-xs px-3 py-1 rounded shadow z-[1000] hover:bg-blue-700"
    >
      {{ selectingWatershed ? 'Cancel' : 'Watershed' }}
    </button>
    <button
      @click="showEco = !showEco"
      class="absolute bottom-14 left-2 bg-green-600 text-white text-xs px-3 py-1 rounded shadow z-[1000] hover:bg-green-700"
    >
      {{ showEco ? 'Hide' : 'Show' }} Ecoregions
    </button>

    <LGeoJson v-if="watershed" :geojson="watershed" :options="{ style: { color: '#0077ff', weight: 2, fillOpacity: 0.15 } }" />
    <LGeoJson v-if="showEco" :geojson="ecoregions" :options="{ style: ecoStyle }" />
  </LMap>
</template>
