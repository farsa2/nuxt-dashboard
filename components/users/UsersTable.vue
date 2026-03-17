<script setup lang="ts">
import type { User } from '~/types/user'

defineProps<{
  users: User[]
}>()
</script>

<template>
  <div class="table-wrap">
    <table class="table">
      <thead>
        <tr>
          <th>User</th>
          <th>Email</th>
          <th>Role</th>
          <th>Status</th>
          <th>Company</th>
        </tr>
      </thead>

      <tbody>
        <tr v-for="user in users" :key="user.id" class="border-t border-slate-200 dark:border-slate-800">
          <td>
            <NuxtLink :to="`/users/${user.id}`" class="flex items-center gap-3 hover:opacity-80">
              <img
                :src="user.image || `https://i.pravatar.cc/100?u=${user.id}`"
                :alt="user.firstName"
                class="h-10 w-10 rounded-full object-cover"
              />
              <div>
                <p class="font-medium">{{ user.firstName }} {{ user.lastName }}</p>
                <p class="text-xs text-slate-500 dark:text-slate-400">ID: {{ user.id }}</p>
              </div>
            </NuxtLink>
          </td>
          <td>{{ user.email }}</td>
          <td class="capitalize">{{ user.role }}</td>
          <td>
            <span :class="user.status === 'active' ? 'badge-success' : 'badge-muted'">
              {{ user.status }}
            </span>
          </td>
          <td>{{ user.company?.title || '—' }}</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>