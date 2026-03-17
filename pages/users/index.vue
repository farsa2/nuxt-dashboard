<script setup lang="ts">
definePageMeta({
  middleware: 'auth',
})

const usersStore = useUsersStore()

await callOnce('users-page', () => usersStore.fetchUsers())

watch(
  () => usersStore.totalPages,
  (value) => {
    if (usersStore.page > value) {
      usersStore.setPage(1)
    }
  },
)
</script>

<template>
  <section class="space-y-6">
    <div>
      <h1 class="page-title">Users</h1>
      <p class="page-subtitle">Search, filter and inspect user details.</p>
    </div>

    <UsersFilters />

    <div v-if="usersStore.loading" class="space-y-3">
      <AppSkeleton v-for="item in 6" :key="item" height="64px" />
    </div>

    <div v-else-if="usersStore.error" class="card">
      <p class="text-red-500">{{ usersStore.error }}</p>
    </div>

    <div v-else-if="!usersStore.filteredUsers.length" class="card">
      <p class="font-medium">No users found</p>
      <p class="mt-2 text-sm text-slate-500 dark:text-slate-400">
        Try changing the search query or selected role.
      </p>
    </div>

    <template v-else>
      <UsersTable :users="usersStore.paginatedUsers" />

      <div class="flex items-center justify-between gap-3">
        <p class="text-sm text-slate-500 dark:text-slate-400">
          Page {{ usersStore.page }} of {{ usersStore.totalPages }}
        </p>

        <div class="flex items-center gap-2">
          <button
            class="btn-secondary"
            :disabled="usersStore.page === 1"
            @click="usersStore.setPage(usersStore.page - 1)"
          >
            Previous
          </button>
          <button
            class="btn-primary"
            :disabled="usersStore.page === usersStore.totalPages"
            @click="usersStore.setPage(usersStore.page + 1)"
          >
            Next
          </button>
        </div>
      </div>
    </template>
  </section>
</template>