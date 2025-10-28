<script setup>
import { computed, ref } from "vue";
import { useFetch } from "../composables/useFetch.js";
import Tabs from "../components/Tabs.vue";
import CarbonNWCard from "../components/CarbonNWCard.vue";
import LoadingSpinner from "../components/LoadingSpinner.vue";
import AirQualityCard from "../components/AirQualityCard.vue";
import BeaverBusMap from "../components/BeaverBusMap.vue";
import CardWrapper from "../components/CardWrapper.vue";
import { Base64 } from "js-base64";
import SolarCard from "../components/SolarCard.vue";
import WindCard from "../components/WindCard.vue";
import AirTrendCard from "../components/AirTrendCard.vue";
import CampusMap from "../components/CampusMap.vue";
import RenewableCard from "../components/RenewableCard.vue";
import WatershedCard from "../components/WatershedCard.vue";
import ClimatiqCard from "../components/ClimatiqCard.vue";
import WeatherCard from "../components/WeatherCard.vue";
import RedGrantsCard from "../components/RedGrantsCard.vue";

const activeTab = ref("energy");

const { data, loading } = useFetch(
  "https://api.carbonintensity.org.uk/intensity"
);

const latest = computed(() => (data.value ? data.value.data[0] : null));

// Air quality via Open-Meteo (CORS-enabled)
const {
  data: airData,
  loading: airLoading,
  error: airError,
} = useFetch(
  "https://air-quality-api.open-meteo.com/v1/air-quality?latitude=44.5646&longitude=-123.2620&hourly=pm2_5&timezone=UTC"
);
const pm25 = computed(() =>
  airData.value?.hourly?.pm2_5 ? airData.value.hourly.pm2_5[0] : null
);

// Beaver Bus JSON behind simple passthrough proxy to add CORS header
const authHeader =
  "Basic " +
  Base64.encode(
    `${import.meta.env.VITE_BBUS_KEY}:${import.meta.env.VITE_BBUS_SECRET}`
  );

const busLoading = false;
const busError = true;

// Solar & Wind forecast
const { data: meteoData } = useFetch(
  "https://api.open-meteo.com/v1/forecast?latitude=44.5646&longitude=-123.2620&hourly=direct_normal_irradiance,wind_speed_100m&timezone=UTC&forecast_days=1"
);
const solarVals = computed(
  () => meteoData.value?.hourly?.direct_normal_irradiance ?? []
);
const windVals = computed(() => meteoData.value?.hourly?.wind_speed_100m ?? []);
const meteoLabels = computed(() => meteoData.value?.hourly?.time ?? []);

// OpenAQ 48-h trend via proxy to bypass CORS
// const openaqUrl =
//   "https://api.allorigins.win/raw?url=" +
//   encodeURIComponent(
//     "https://api.openaq.org/v2/measurements?coordinates=44.5646,-123.2620&parameter=pm25&limit=48&sort=desc"
//   );
// const { data: aqHist } = useFetch(openaqUrl);
// const aqVals = computed(() =>
//   aqHist.value ? aqHist.value.results.map((r) => r.value).reverse() : []
// );
// const aqLabels = computed(() =>
//   aqHist.value
//     ? aqHist.value.results.map((r) => r.date.utc.slice(11, 16)).reverse()
//     : []
// );

// OSU Locations API requires auth; card disabled for now
</script>

<template>
  <section id="hero" class="h-[55vh] md:h-[60vh] relative flex flex-col items-center justify-center text-center bg-[url('/osumap.png')] bg-cover bg-center bg-fixed">
    <div class="absolute inset-0 bg-gradient-to-b from-[rgba(215,63,9,0.7)] via-[rgba(215,63,9,0.4)] to-transparent"></div>
    <h1 class="relative text-4xl md:text-6xl font-extrabold text-white mb-4">EcoBeavs</h1>
    <p class="relative text-lg md:text-2xl text-white/80 max-w-xl">Oregon State University's Sustainability Dashboard</p>
    <div class="absolute bottom-10 text-white animate-bounce">↓</div>
  </section>

  <Tabs v-model:active="activeTab" />
  <div v-if="activeTab === 'energy'" class="grid gap-6 md:grid-cols-2 lg:grid-cols-3 auto-rows-fr">
    <LoadingSpinner v-if="loading" />
    <!-- <CarbonNWCard /> -->
    <SolarCard v-if="solarVals.length" :irradiance="solarVals" :labels="meteoLabels" />
    <WindCard v-if="windVals.length" :speeds="windVals" :labels="meteoLabels" />
    <RedGrantsCard />
    <WeatherCard />
    <AirQualityCard v-if="pm25 !== null" :value="pm25" />
  </div>

  <div v-if="activeTab === 'campus'" class="grid gap-6 md:grid-cols-2 auto-rows-fr" id="campus">
    <CardWrapper class="md:col-span-2">
      <CampusMap />
    </CardWrapper>
  </div>
</template>
