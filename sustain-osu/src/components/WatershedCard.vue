<script setup>
import CardWrapper from "./CardWrapper.vue";
import { ref, onMounted } from "vue";

const meta = ref(null);
const loading = ref(true);
const error = ref(null);

onMounted(async () => {
  try {
    const res = await fetch("/epa/watershed?pstartcomid=180505");
    const json = await res.json();
    meta.value = json.meta;
  } catch (e) {
    error.value = e;
  } finally {
    loading.value = false;
  }
});
</script>

<template>
  <CardWrapper>
    <h2 class="font-semibold text-base mb-1">Upstream Watershed</h2>
    <div v-if="loading" class="text-xs">Loading…</div>
    <div v-else-if="error" class="text-xs text-red-500">Error</div>
    <div v-else class="space-y-1 text-sm">
      <p><strong>Area:</strong> {{ meta.area_km2.toFixed(1) }} km²</p>
      <p><strong>HUC-8:</strong> {{ meta.huc8 }}</p>
      <button
        class="text-blue-600 underline text-xs"
        @click="$emit('show-watershed')"
      >View on map</button>
    </div>
  </CardWrapper>
</template>
