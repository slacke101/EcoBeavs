<script setup>
import CardWrapper from "./CardWrapper.vue";
import SparkLine from "./SparkLine.vue";
import { computed } from "vue";
const props = defineProps({ speeds: Array, labels: Array });
const avg = computed(() => {
  if (!props.speeds.length) return 0;
  return props.speeds.reduce((a, b) => a + b, 0) / props.speeds.length;
});
</script>

<template>
  <CardWrapper>
    <h2 class="font-semibold text-lg mb-1">Wind Speed (Next 24h)</h2>
    <p class="text-3xl font-bold text-blue-600 mb-2">
      {{ avg.toFixed(1) }} m/s
    </p>
    <SparkLine :labels="labels" :data="speeds" borderColor="#3b82f6" />
  </CardWrapper>
</template>
