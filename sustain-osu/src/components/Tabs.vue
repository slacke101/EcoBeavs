<script setup>
import { ref } from "vue";
const tabs = [
  { id: "energy", label: "Energy" },
  { id: "campus", label: "Campus" },
];
const active = defineModel("active");
</script>
<template>
  <div class="flex gap-2 border-b mb-6">
    <button
      v-for="t in tabs"
      :key="t.id"
      @click="$emit('update:active', t.id)"
      :class="[
        'px-4 py-2 rounded-t-md font-medium',
        active === t.id
          ? 'bg-brand text-white'
          : 'bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300',
      ]"
    >
      {{ t.label }}
    </button>
  </div>
</template>
