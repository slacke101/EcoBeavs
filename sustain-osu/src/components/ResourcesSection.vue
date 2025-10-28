<script setup>
import CardWrapper from "./CardWrapper.vue";
const links = [
  { title: "OSU Sustainability", desc: "Programs, reports, and campus initiatives.", url: "https://sustainability.oregonstate.edu/" },
  { title: "Oregon Open Data", desc: "Statewide environmental & infrastructure datasets.", url: "https://data.oregon.gov/" },
  { title: "EPA WATERS", desc: "Watershed delineation & hydrology services.", url: "https://api.epa.gov/waters/oas30" },
  { title: "OpenWeather API", desc: "Weather & air data used in EcoBeavs.", url: "https://openweathermap.org/api" },
  { title: "Climatiq", desc: "Emission factors & estimation API.", url: "https://www.climatiq.io/docs" },
  { title: "CTS GTFS (Transit)", desc: "Corvallis Transit System route & stop data.", url: "https://www.corvallisoregon.gov/cts" },
];
</script>

<template>
  <section
    id="resources"
    class="py-16 min-h-screen"
  >

    <div class="max-w-screen-lg mx-auto px-4">
      <h2 class="text-3xl font-extrabold text-primary mb-2">Resources</h2>
      <div class="h-1 w-20 bg-primary mb-6"></div>
      <div class="grid gap-6 md:grid-cols-2 lg:grid-cols-3 text-black">
        <CardWrapper v-for="l in links" :key="l.title" class="hover:rotate-[0.5deg]">
          <h3 class="font-semibold text-lg mb-1">{{ l.title }}</h3>
          <p class="text-sm mb-3 opacity-80">{{ l.desc }}</p>
          <a :href="l.url" target="_blank" class="inline-block text-black bg-primary px-3 py-1 rounded shadow hover:shadow-lg active:scale-95">Visit</a>
        </CardWrapper>
      </div>
    </div>
  </section>
</template>

<style scoped>
</style>
