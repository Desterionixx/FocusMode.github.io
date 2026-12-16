<script setup>
defineProps({ on: Boolean })
defineEmits(['toggle'])
</script>

<template>
  <button
    type="button"
    class="toggle"
    role="switch"
    :aria-checked="on"
    aria-label="Focus mode"
    @click="$emit('toggle')"
  >
    <span class="knob"></span>
  </button>
</template>
