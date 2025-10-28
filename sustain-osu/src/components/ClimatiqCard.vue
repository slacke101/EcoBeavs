<script setup>
import CardWrapper from "./CardWrapper.vue";
import { ref, onMounted } from "vue";

const co2 = ref(null);
const loading = ref(true);

onMounted(async () => {
  try {
    const base =
      "https://b2g6tq7cpax2zq6u3ngemubdki0shark.lambda-url.us-west-2.on.aws";
    const res = await fetch(
      `${base}/climatiq?activity_id=passenger_vehicle-vehicle_type_car-fuel_source_petrol-engine_size_na&quantity=50&unit=km`
    );
    if (!res.ok) throw new Error(res.status);
    const json = await res.json();
    co2.value = json.co2e ?? null;
  } catch (e) {
    console.error("Climatiq fetch failed", e);
  } finally {
    loading.value = false;
  }
});
</script>

<template>
  <CardWrapper>
    <h2 class="font-semibold text-base mb-1">50-km Car Trip</h2>
    <p v-if="loading" class="text-sm">Loading…</p>
    <p v-else-if="co2 !== null" class="text-3xl font-bold text-rose-600">
      {{ co2.toFixed(2) }} <span class="text-sm">kg CO₂e</span>
    </p>
    <p v-else class="text-sm text-red-500">Unavailable</p>
  </CardWrapper>
</template>
