<script setup>
import CardWrapper from "./CardWrapper.vue";
import { ref, onMounted } from "vue";
import axios from "axios";
import { FireIcon } from "@heroicons/vue/24/solid";

const intensity = ref(null);
const showInfo = ref(false);

async function fetchCo2() {
  try {
    const { data } = await axios.get(
      "/energy/carbon?NW"
    );
    intensity.value = data?.gCo2PerKWh ?? null;
  } catch {
    intensity.value = null;
  }
}

onMounted(fetchCo2);
</script>

<template>
  <CardWrapper>
    <div class="flex items-center gap-2 mb-1">
      <FireIcon
        class="w-5 h-5 text-brand cursor-pointer"
        @click="showInfo = !showInfo"
      />
      <h2 class="font-heading font-semibold text-base flex-1">
        NW Grid CO₂ Intensity
      </h2>
    </div>
    <p v-if="intensity !== null" class="text-4xl font-bold text-emerald-600">
      {{ intensity.toFixed(0) }} <span class="text-sm">g CO₂/kWh</span>
    </p>
    <p v-else class="text-sm text-red-500">Unavailable</p>
    <div
      v-if="showInfo"
      class="mt-2 text-xs text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-slate-700 p-2 rounded"
    >
      Lower values mean cleaner electricity in Oregon and Washington. Time
      high-energy tasks when this number is low.
    </div>
  </CardWrapper>
</template>

