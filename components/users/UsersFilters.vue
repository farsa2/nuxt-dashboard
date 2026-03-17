<script setup lang="ts">
const usersStore = useUsersStore()

const search = computed({
  get: () => usersStore.search,
  set: (value: string) => usersStore.setSearch(value),
})

const role = computed({
  get: () => usersStore.role,
  set: (value: string) => usersStore.setRole(value),
})
</script>

<template>
  <div class="grid gap-3 md:grid-cols-[1fr_220px]">
    <input
      v-model="search"
      type="text"
      class="input"
      placeholder="Search by name, email or company"
    />

    <select v-model="role" class="select">
      <option value="all">All roles</option>
      <option value="admin">Admin</option>
      <option value="manager">Manager</option>
      <option value="user">User</option>
    </select>
  </div>
</template>