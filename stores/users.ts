import { defineStore } from 'pinia'
import type { User } from '~/types/user'
import { getUsers } from '~/services/users.service'

export const useUsersStore = defineStore('users', {
  state: () => ({
    users: [] as User[],
    loading: false,
    error: '' as string,
    search: '',
    role: 'all',
    page: 1,
    perPage: 6,
  }),

  getters: {
    filteredUsers(state): User[] {
      let result = [...state.users]

      if (state.search) {
        const query = state.search.toLowerCase()
        result = result.filter((user) => {
          const fullName = `${user.firstName} ${user.lastName}`.toLowerCase()
          return (
            fullName.includes(query) ||
            user.email.toLowerCase().includes(query) ||
            (user.company?.title || '').toLowerCase().includes(query)
          )
        })
      }

      if (state.role !== 'all') {
        result = result.filter((user) => user.role === state.role)
      }

      return result
    },

    paginatedUsers(): User[] {
      const start = (this.page - 1) * this.perPage
      return this.filteredUsers.slice(start, start + this.perPage)
    },

    totalPages(): number {
      return Math.max(1, Math.ceil(this.filteredUsers.length / this.perPage))
    },

    stats(): { total: number; active: number; admins: number; managers: number } {
      return {
        total: this.users.length,
        active: this.users.filter((user) => user.status === 'active').length,
        admins: this.users.filter((user) => user.role === 'admin').length,
        managers: this.users.filter((user) => user.role === 'manager').length,
      }
    },
  },

  actions: {
    async fetchUsers() {
      this.loading = true
      this.error = ''

      try {
        this.users = await getUsers()
      } catch (error) {
        console.error(error)
        this.error = 'Failed to load users'
      } finally {
        this.loading = false
      }
    },

    setSearch(value: string) {
      this.search = value
      this.page = 1
    },

    setRole(value: string) {
      this.role = value
      this.page = 1
    },

    setPage(value: number) {
      this.page = value
    },
  },
})