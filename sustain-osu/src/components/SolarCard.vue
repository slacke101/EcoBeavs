<script setup>
import CardWrapper from "./CardWrapper.vue";
import SparkLine from "./SparkLine.vue";
import { computed, ref, onMounted } from "vue";
import { SunIcon } from "@heroicons/vue/24/solid";
import { CountUp } from "countup.js";
const props = defineProps({
  irradiance: Array, // numbers kW/m2
  labels: Array, // time strings
});
const peak = computed(() =>
  props.irradiance.length ? Math.max(...props.irradiance) : 0
);
const numRef = ref(null);
onMounted(() => {
  if (numRef.value)
    new CountUp(numRef.value, peak.value, { duration: 1 }).start();
});
</script>

<template>
  <CardWrapper>
    <div class="flex items-center gap-2 mb-1">
      <SunIcon class="w-5 h-5 text-brand" />
      <h2 class="font-heading font-semibold text-base flex-1">
        Peak Solar (24h)
      </h2>
    </div>
    <p class="text-3xl font-bold text-brand mb-2">
      <span ref="numRef"></span>
      <span class="text-sm"> kW/m²</span>
    </p>
    <SparkLine :labels="labels" :data="irradiance" borderColor="#fbbf24" />
  </CardWrapper>
</template>
