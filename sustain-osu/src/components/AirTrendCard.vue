<script setup>
import CardWrapper from "./CardWrapper.vue";
import SparkLine from "./SparkLine.vue";
const props = defineProps({ values: Array, labels: Array });
</script>
<template>
  <CardWrapper>
    <h2 class="font-semibold text-lg mb-1">PM₂.₅ – 48 h Trend</h2>
    <p class="text-3xl font-bold text-emerald-700 mb-2">
      {{ values[0] }} μg/m³
    </p>
    <SparkLine :labels="labels" :data="values" borderColor="#fb923c" />
  </CardWrapper>
</template>
