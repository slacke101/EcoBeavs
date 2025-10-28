<script setup>
import { computed } from "vue";

const props = defineProps({ value: Number });

const levelClass = computed(() =>
  props.value <= 12
    ? "text-emerald-600"
    : props.value <= 35
    ? "text-yellow-500"
    : "text-red-600"
);
const phrase = computed(() =>
  props.value <= 12 ? "Good" : props.value <= 35 ? "Moderate" : "Unhealthy"
);
</script>

<template>
  <div class="bg-white shadow rounded p-5">
    <h2 class="font-semibold text-lg mb-1">Air Quality (PM₂.₅)</h2>
    <p :class="levelClass" class="text-4xl font-bold mb-1">{{ value }}</p>
    <p class="text-sm text-gray-500">µg/m³ — {{ phrase }}</p>
  </div>
</template>
