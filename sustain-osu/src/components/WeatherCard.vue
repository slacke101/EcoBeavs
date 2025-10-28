<script setup>
import CardWrapper from "./CardWrapper.vue";
import { ref, onMounted } from "vue";

const weather = ref(null);
const loading = ref(true);
const base = "https://b2g6tq7cpax2zq6u3ngemubdki0shark.lambda-url.us-west-2.on.aws";

onMounted(async () => {
  try {
    const res = await fetch(`${base}/weather?city=Corvallis`);
    if (!res.ok) throw new Error(res.status);
    weather.value = await res.json();
  } catch (e) {
    console.error("Weather fetch failed", e);
  } finally {
    loading.value = false;
  }
});

function toF(c) { return Math.round((c * 9) / 5 + 32); }
</script>

<template>
  <CardWrapper>
    <h2 class="font-semibold text-base mb-1">Corvallis Weather</h2>
    <p v-if="loading" class="text-sm">Loading…</p>
    <template v-else-if="weather">
      <div class="flex items-center gap-2">
        <img :src="`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`" class="w-10 h-10" />
        <div>
          <p class="text-3xl font-bold">{{ toF(weather.main.temp) }}°F</p>
          <p class="text-xs capitalize">{{ weather.weather[0].description }}</p>
        </div>
      </div>
    </template>
    <p v-else class="text-sm text-red-500">Unavailable</p>
  </CardWrapper>
</template>
