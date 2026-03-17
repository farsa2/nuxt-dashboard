<script setup lang="ts">
defineProps<{
  title: string
  value: number | string
  hint: string
}>()
</script>

<template>
  <AppCard>
    <p class="text-sm text-slate-500 dark:text-slate-400">{{ title }}</p>
    <p class="mt-3 text-3xl font-semibold">{{ value }}</p>
    <p class="mt-2 text-xs text-slate-500 dark:text-slate-400">{{ hint }}</p>
  </AppCard>
</template>