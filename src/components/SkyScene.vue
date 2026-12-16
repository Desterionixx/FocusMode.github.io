<script setup>
// Pseudo-random but stable values give every firefly its own path.
const rand = (i, k) => Math.abs(Math.sin(i * 91.7 + k * 47.3) * 10000) % 1
const range = (i, k, min, max) => min + rand(i, k) * (max - min)

const fireflies = Array.from({ length: 18 }, (_, i) => ({
  left: `${range(i, 1, 4, 96)}%`,
  top: `${range(i, 2, 42, 94)}%`,
  '--x1': `${range(i, 3, -60, 60)}px`,
  '--y1': `${range(i, 4, -70, 30)}px`,
  '--x2': `${range(i, 5, -60, 60)}px`,
  '--y2': `${range(i, 6, -50, 50)}px`,
  '--drift': `${range(i, 7, 14, 28)}s`,
  '--blink': `${range(i, 8, 3, 7)}s`,
  '--delay': `${-range(i, 9, 0, 20)}s`,
}))
</script>

<template>
  <div class="scene" aria-hidden="true">
    <div class="layer night"></div>
    <div class="layer stars"></div>
    <div class="layer dawn"></div>
    <div class="layer day"></div>
    <div class="moon"></div>
    <div class="sun"></div>
    <svg class="hills" viewBox="0 0 1000 200" preserveAspectRatio="none">
      <path class="far" d="M0 110 C150 50 300 70 450 115 S750 150 1000 60 V200 H0Z" />
      <path class="near" d="M0 160 C200 110 330 175 520 165 S820 105 1000 145 V200 H0Z" />
    </svg>
    <div class="fireflies">
      <span v-for="(style, i) in fireflies" :key="i" class="firefly" :style="style"><i></i></span>
    </div>
  </div>
</template>
