<script setup lang="ts">
defineProps<{
  toggleTheme: () => void
}>()

const authStore = useAuthStore()
</script>

<template>
  <header class="sticky top-0 z-10 border-b border-slate-200 bg-white/90 backdrop-blur dark:border-slate-800 dark:bg-slate-900/90">
    <div class="flex items-center justify-between gap-4 px-4 py-4 md:px-6">
      <div>
        <p class="text-sm text-slate-500 dark:text-slate-400">Welcome back</p>
        <p class="font-semibold">{{ authStore.user?.name || 'Dashboard User' }}</p>
      </div>

      <div class="flex items-center gap-2">
        <button class="btn-secondary" @click="toggleTheme">
          Toggle theme
        </button>
        <button class="btn-primary" @click="authStore.logout()">
          Logout
        </button>
      </div>
    </div>
  </header>
</template>