<script setup lang="ts">
const authStore = useAuthStore()
const colorMode = useColorMode()

onMounted(() => {
  authStore.restoreSession()
})

const toggleTheme = () => {
  colorMode.preference = colorMode.value === 'dark' ? 'light' : 'dark'
}
</script>

<template>
  <div class="min-h-screen">
    <div class="grid min-h-screen lg:grid-cols-[260px_1fr]">
      <AppSidebar />
      <div class="min-w-0">
        <AppHeader :toggle-theme="toggleTheme" />
        <main class="p-4 md:p-6">
          <slot />
        </main>
      </div>
    </div>
  </div>
</template>