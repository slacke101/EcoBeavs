<script setup>
import NavBar from "./components/NavBar.vue";
import Home from "./views/Home.vue";
import { ref, onMounted } from "vue";
import FooterBar from "./components/FooterBar.vue";
import AOS from "aos";
import "aos/dist/aos.css";
import ResourcesSection from "./components/ResourcesSection.vue";
const isDark = ref(false);
const toggleDark = () => {
  isDark.value = !isDark.value;
  document.documentElement.classList.toggle("dark", isDark.value);
};
onMounted(() => {
  isDark.value = document.documentElement.classList.contains("dark");
  AOS.init({ duration: 600, once: true });
});
</script>

<template>
  <NavBar />
  <router-view />
  <FooterBar />
</template>

<style scoped>
@import url("https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap");
/* no background pattern for pro look */
@keyframes fade-in { from { opacity:0; transform: translateY(20px);} to {opacity:1; transform:none;} }
.animate-fade-in { animation: fade-in .8s forwards; }
</style>
