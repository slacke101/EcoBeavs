<template>
  <transition
    enter-from-class="opacity-0 translate-y-4"
    enter-active-class="duration-700"
    enter-to-class="opacity-100 translate-y-0"
  >
    <div
      class="rounded-xl bg-white text-black ring-2 ring-primary/40 p-6 flex flex-col gap-3 transition transform hover:-translate-y-2 hover:shadow-2xl"
    >
      <slot />
    </div>
  </transition>
</template>
