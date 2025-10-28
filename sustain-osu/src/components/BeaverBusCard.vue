<script setup>
const props = defineProps({ count: Number });
</script>

<template>
  <div class="bg-white shadow rounded p-5">
    <h2 class="font-semibold text-lg mb-1">Beaver Bus – Active Shuttles</h2>
    <p class="text-5xl font-bold text-green-700 mb-2">{{ count }}</p>
    <p class="text-sm text-gray-500">
      Number of buses currently tracked on campus
    </p>
  </div>
</template>
