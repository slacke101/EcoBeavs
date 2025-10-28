<script setup>
import CardWrapper from "./CardWrapper.vue";
import { Bar } from "vue-chartjs";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend,
} from "chart.js";
import { useRedGrants } from "../composables/useRedGrants.js";

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);

const { years, totals } = useRedGrants();

const chartData = {
  labels: years.value,
  datasets: [
    {
      label: "Grant $ (k)",
      data: totals.value.map((v) => (v / 1000).toFixed(1)),
      backgroundColor: "#d73f09",
    },
  ],
};

const chartOpts = {
  responsive: true,
  maintainAspectRatio: false,
  scales: {
    x: { grid: { display: false } },
    y: { grid: { color: "#eee" }, ticks: { callback: (v) => `$${v}k` } },
  },
  plugins: { legend: { display: false } },
};
</script>

<template>
  <CardWrapper>
    <h2 class="font-semibold text-base mb-2">OR Renewable Energy Grants</h2>
    <div class="w-full h-40">
      <Bar :data="chartData" :options="chartOpts" />
    </div>
  </CardWrapper>
</template>
