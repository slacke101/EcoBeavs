import { createRouter, createWebHistory } from 'vue-router';
import Home from '../views/Home.vue';
import Resources from '../views/Resources.vue';

const routes = [
  { path: '/', component: Home },
  { path: '/resources', component: Resources },
];

export const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior() { return { top: 0 }; }
});
