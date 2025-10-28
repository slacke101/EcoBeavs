<script setup>
import CardWrapper from "./CardWrapper.vue";
import { ref, onMounted } from "vue";
import axios from "axios";
import { InformationCircleIcon } from "@heroicons/vue/24/solid";

const pct = ref(null);
const showInfo = ref(false);
async function fetchShare() {
  try {
    const { data } = await axios.get(
      "/energy/charts?region=US_OR"
    );
    pct.value = data?.renewables_percent ?? null;
  } catch (e) {
    pct.value = null;
  }
}

onMounted(fetchShare);
</script>

<template>
  <CardWrapper>
    <div class="flex items-center gap-2 mb-1">
      <InformationCircleIcon
        class="w-5 h-5 text-brand cursor-pointer"
        @click="showInfo = !showInfo"
      />
      <h2 class="font-heading font-semibold text-base flex-1">
        Oregon Grid Renewables
      </h2>
    </div>
    <p v-if="pct !== null" class="text-4xl font-bold text-emerald-600">
      {{ pct.toFixed(0) }}<span class="text-xl"> %</span>
    </p>
    <p v-else class="text-sm text-red-500">Unavailable</p>

    <div
      v-if="showInfo"
      class="mt-2 text-xs text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-slate-700 p-2 rounded"
    >
      Higher renewable share means lower average carbon per kWh. Consider
      running energy-intensive tasks (laundry, 3-D printing) when this
      percentage is high.
      <a
        href="https://sustainability.oregonstate.edu/energy"
        target="_blank"
        class="text-brand underline"
        >Learn more</a
      >
    </div>
  </CardWrapper>
</template>
