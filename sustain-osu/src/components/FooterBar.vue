<template>
  <footer class="mt-10 border-t py-6 bg-white/90 dark:bg-slate-900/80">
    <div class="max-w-screen-lg mx-auto px-4 flex items-center justify-between">
      <p class="text-sm text-slate-700 dark:text-slate-300">© {{ new Date().getFullYear() }} EcoBeavs</p>
      <img :src="osufooter" alt="OSU Footer" class="max-h-10 md:max-h-12 object-contain" />
    </div>
  </footer>
</template>

<script setup>
import osufooter from "../assets/osufooter.png";
</script>
