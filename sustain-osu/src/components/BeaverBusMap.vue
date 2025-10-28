<script setup>
import { LMap, LTileLayer, LMarker } from "@vue-leaflet/vue-leaflet";
import { icon } from "leaflet";

const props = defineProps({ buses: Array });

const busIcon = icon({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});
</script>

<template>
  <div class="bg-white shadow rounded p-4">
    <h2 class="font-semibold text-lg mb-2">Beaver Bus (Live)</h2>
    <LMap
      :zoom="14"
      :center="[44.5646, -123.262]"
      style="height: 300px"
      class="rounded"
    >
      <LTileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
      <LMarker
        v-for="bus in buses"
        :key="bus.VehicleID"
        :lat-lng="[bus.Latitude, bus.Longitude]"
        :icon="busIcon"
      />
    </LMap>
  </div>
</template>
