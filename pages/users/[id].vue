<script setup lang="ts">
import type { User } from '~/types/user'
import { getUserById } from '~/services/users.service'

definePageMeta({
  middleware: 'auth',
})

const route = useRoute()

const { data: user, pending, error } = await useAsyncData<User>(
  `user-${route.params.id}`,
  () => getUserById(String(route.params.id)),
)
</script>

<template>
  <section class="space-y-6">
    <div>
      <NuxtLink to="/users" class="text-sm text-slate-500 hover:text-slate-900 dark:hover:text-white">
        ← Back to users
      </NuxtLink>
    </div>

    <div v-if="pending" class="grid gap-4 lg:grid-cols-[280px_1fr]">
      <AppSkeleton height="320px" />
      <AppSkeleton height="320px" />
    </div>

    <div v-else-if="error || !user" class="card">
      <p class="text-red-500">Failed to load user profile.</p>
    </div>

    <div v-else class="grid gap-4 lg:grid-cols-[280px_1fr]">
      <AppCard>
        <div class="flex flex-col items-center text-center">
          <img
            :src="user.image || `https://i.pravatar.cc/160?u=${user.id}`"
            :alt="user.firstName"
            class="h-24 w-24 rounded-full object-cover"
          />
          <h1 class="mt-4 text-xl font-semibold">{{ user.firstName }} {{ user.lastName }}</h1>
          <p class="mt-1 text-sm text-slate-500 dark:text-slate-400">{{ user.email }}</p>
          <div class="mt-4 flex gap-2">
            <span :class="user.status === 'active' ? 'badge-success' : 'badge-muted'">{{ user.status }}</span>
            <span class="badge-muted capitalize">{{ user.role }}</span>
          </div>
        </div>
      </AppCard>

      <AppCard>
        <h2 class="text-lg font-semibold">User details</h2>

        <div class="mt-5 grid gap-4 md:grid-cols-2">
          <div>
            <p class="text-xs uppercase tracking-wider text-slate-500">First name</p>
            <p class="mt-2 font-medium">{{ user.firstName }}</p>
          </div>
          <div>
            <p class="text-xs uppercase tracking-wider text-slate-500">Last name</p>
            <p class="mt-2 font-medium">{{ user.lastName }}</p>
          </div>
          <div>
            <p class="text-xs uppercase tracking-wider text-slate-500">Email</p>
            <p class="mt-2 font-medium">{{ user.email }}</p>
          </div>
          <div>
            <p class="text-xs uppercase tracking-wider text-slate-500">Phone</p>
            <p class="mt-2 font-medium">{{ user.phone || '—' }}</p>
          </div>
          <div>
            <p class="text-xs uppercase tracking-wider text-slate-500">Company</p>
            <p class="mt-2 font-medium">{{ user.company?.title || '—' }}</p>
          </div>
          <div>
            <p class="text-xs uppercase tracking-wider text-slate-500">Department</p>
            <p class="mt-2 font-medium">{{ user.company?.department || '—' }}</p>
          </div>
        </div>
      </AppCard>
    </div>
  </section>
</template>