<script setup>
import { Line } from "vue-chartjs";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend
);

const props = defineProps({
  labels: Array,
  data: Array,
  borderColor: { type: String, default: "#10b981" },
});

const chartData = {
  labels: props.labels,
  datasets: [
    {
      data: props.data,
      borderColor: props.borderColor,
      backgroundColor: "transparent",
      tension: 0.3,
      pointRadius: 0,
    },
  ],
};

const chartOpts = {
  responsive: true,
  maintainAspectRatio: false,
  scales: { x: { display: false }, y: { display: false } },
  plugins: { legend: { display: false }, tooltip: { enabled: false } },
};
</script>

<template>
  <div class="w-full h-20">
    <Line :data="chartData" :options="chartOpts" />
  </div>
</template>
