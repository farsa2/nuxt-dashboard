<template>
  <div class="animate-pulse rounded-2xl bg-slate-200 dark:bg-slate-800" :style="{ height, width }" />
</template>

<script setup lang="ts">
withDefaults(
  defineProps<{
    width?: string
    height?: string
  }>(),
  {
    width: '100%',
    height: '20px',
  },
)
</script>