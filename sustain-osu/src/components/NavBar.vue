<template>
  <header
    class="fixed inset-x-0 top-0 z-50 bg-white/90 text-black dark:bg-slate-900/80 shadow flex items-center justify-between px-4 py-2"
  >
    <router-link to="/" class="font-bold text-lg text-primary">EcoBeavs</router-link>
    <nav class="space-x-4 text-sm">
      <router-link
        to="/resources"
        :class="['hover:underline', isActive('/resources') ? 'text-primary font-semibold' : 'text-black']"
      >
        Resources
      </router-link>
      <button @click="toggleDark" class="ml-4 text-xs border px-2 py-1 rounded">🌓</button>
    </nav>
  </header>
</template>

<script setup>
import { useRoute } from 'vue-router';
const route = useRoute();
function toggleDark() {
  document.documentElement.classList.toggle("dark");
}
function isActive(p) { return route.path === p; }
</script>

<style scoped>
header { transition: background 0.3s ease; }
</style>
