<script setup lang="ts">
definePageMeta({
  layout: 'auth',
  middleware: 'auth',
})

const authStore = useAuthStore()

const form = reactive({
  email: 'demo@admin.com',
  password: '123456',
})

const pending = ref(false)

const handleSubmit = async () => {
  pending.value = true

  const success = authStore.login({
    email: form.email,
    password: form.password,
  })

  pending.value = false

  if (success) {
    await navigateTo('/')
  }
}
</script>

<template>
  <div class="card">
    <div class="mb-6">
      <h1 class="page-title">Login</h1>
      <p class="page-subtitle">Use demo@admin.com / 123456</p>
    </div>

    <form class="space-y-4" @submit.prevent="handleSubmit">
      <div>
        <label class="mb-2 block text-sm font-medium">Email</label>
        <input v-model="form.email" type="email" class="input" />
      </div>

      <div>
        <label class="mb-2 block text-sm font-medium">Password</label>
        <input v-model="form.password" type="password" class="input" />
      </div>

      <p v-if="authStore.error" class="text-sm text-red-500">
        {{ authStore.error }}
      </p>

      <button type="submit" class="btn-primary w-full" :disabled="pending">
        {{ pending ? 'Signing in...' : 'Sign in' }}
      </button>
    </form>
  </div>
</template>