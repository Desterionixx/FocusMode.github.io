<script setup>
import SkyScene from './components/SkyScene.vue'
import FocusToggle from './components/FocusToggle.vue'
import { useStopwatch } from './composables/useStopwatch'

const { running, formatted, toggle } = useStopwatch()
</script>

<template>
  <main class="app" :class="{ 'is-on': running }">
    <SkyScene />
    <div class="ritual">
      <h1 class="sr-only">Focus Mode</h1>
      <!-- Space is always reserved, so the toggle never jumps. -->
      <div class="timer" role="timer" :aria-hidden="!running">{{ formatted }}</div>
      <FocusToggle :on="running" @toggle="toggle" />
      <p class="state" aria-live="polite">{{ running ? 'FOCUS ON' : 'FOCUS OFF' }}</p>
    </div>
  </main>
</template>
