<script setup>
const props = defineProps({ locations: Number });
</script>

<template>
  <div class="bg-white shadow rounded p-5">
    <h2 class="font-semibold text-lg mb-1">OSU Recycling Spots</h2>
    <p class="text-5xl font-bold text-blue-600 mb-2">{{ locations }}</p>
    <p class="text-sm text-gray-500">
      Total recycling-tagged locations on campus
    </p>
  </div>
</template>
