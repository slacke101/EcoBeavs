<script setup>
import dayjs from "dayjs";
import { AcademicCapIcon } from "@heroicons/vue/24/solid";
import { CountUp } from "countup.js";
import { ref, onMounted } from "vue";

const props = defineProps({
  value: Number,
  forecast: Number,
  from: String,
  to: String,
});

const pretty = (iso) => dayjs(iso).format("HH:mm");

const numRef = ref(null);

onMounted(() => {
  if (numRef.value) {
    new CountUp(numRef.value, props.value, { duration: 1 }).start();
  }
});
</script>

<template>
  <CardWrapper>
    <div class="flex items-center gap-2 mb-1">
      <AcademicCapIcon class="w-5 h-5 text-brand" />
      <h2 class="font-semibold text-base">UK Grid Carbon Intensity</h2>
    </div>
    <p class="text-5xl font-bold text-emerald-600 mb-1">
      <span ref="numRef"></span>
      <span class="text-xl"> g CO₂/kWh</span>
    </p>
    <p class="text-sm text-gray-500">
      Next slot: <strong>{{ forecast }}</strong> g CO₂/kWh
    </p>
    <p class="text-xs text-gray-400">
      {{ pretty(from) }} – {{ pretty(to) }} UTC
    </p>
  </CardWrapper>
</template>
