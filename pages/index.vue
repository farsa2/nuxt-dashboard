<script setup lang="ts">
definePageMeta({
  middleware: 'auth',
})

const usersStore = useUsersStore()

await callOnce('users-dashboard', () => usersStore.fetchUsers())
</script>

<template>
  <section class="space-y-6">
    <div>
      <h1 class="page-title">Dashboard overview</h1>
      <p class="page-subtitle">Production-style admin panel built with Nuxt 3 and Pinia.</p>
    </div>

    <div v-if="usersStore.loading" class="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      <AppSkeleton v-for="item in 4" :key="item" height="132px" />
    </div>

    <div v-else class="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      <StatCard title="Total users" :value="usersStore.stats.total" hint="Imported from DummyJSON API" />
      <StatCard title="Active users" :value="usersStore.stats.active" hint="Status assigned locally" />
      <StatCard title="Admins" :value="usersStore.stats.admins" hint="Role-based overview" />
      <StatCard title="Managers" :value="usersStore.stats.managers" hint="Useful for filters demo" />
    </div>

    <div class="grid gap-4 xl:grid-cols-[1.6fr_1fr]">
      <AppCard>
        <div class="mb-4 flex items-center justify-between">
          <h2 class="text-lg font-semibold">Recent users</h2>
          <NuxtLink to="/users" class="text-sm text-slate-500 hover:text-slate-900 dark:hover:text-white">
            View all
          </NuxtLink>
        </div>

        <div class="space-y-4">
          <div
            v-for="user in usersStore.users.slice(0, 5)"
            :key="user.id"
            class="flex items-center justify-between gap-3 rounded-xl border border-slate-200 p-3 dark:border-slate-800"
          >
            <div class="flex items-center gap-3">
              <img
                :src="user.image || `https://i.pravatar.cc/100?u=${user.id}`"
                :alt="user.firstName"
                class="h-10 w-10 rounded-full object-cover"
              />
              <div>
                <p class="font-medium">{{ user.firstName }} {{ user.lastName }}</p>
                <p class="text-xs text-slate-500 dark:text-slate-400">{{ user.email }}</p>
              </div>
            </div>

            <span :class="user.status === 'active' ? 'badge-success' : 'badge-muted'">
              {{ user.status }}
            </span>
          </div>
        </div>
      </AppCard>

      <AppCard>
        <h2 class="text-lg font-semibold">What this project shows</h2>
        <ul class="mt-4 space-y-3 text-sm text-slate-600 dark:text-slate-300">
          <li>• Nuxt 3 routing and layouts</li>
          <li>• Protected pages with middleware</li>
          <li>• Pinia state management</li>
          <li>• API integration with loading/error states</li>
          <li>• Reusable UI components</li>
          <li>• Dark mode support</li>
        </ul>
      </AppCard>
    </div>
  </section>
</template>