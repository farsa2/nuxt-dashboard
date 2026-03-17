import { defineStore } from 'pinia'

interface LoginPayload {
  email: string
  password: string
}

interface AuthUser {
  email: string
  name: string
}

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: null as AuthUser | null,
    token: null as string | null,
    error: '' as string,
  }),

  getters: {
    isAuthenticated: (state) => Boolean(state.token),
  },

  actions: {
    login(payload: LoginPayload) {
      this.error = ''

      if (payload.email === 'demo@admin.com' && payload.password === '123456') {
        const token = useCookie<string | null>('auth_token', {
          default: () => null,
        })

        token.value = 'demo-token'
        this.token = token.value
        this.user = {
          email: payload.email,
          name: 'Denis Admin',
        }
        return true
      }

      this.error = 'Invalid email or password'
      return false
    },

    restoreSession() {
      const token = useCookie<string | null>('auth_token', {
        default: () => null,
      })

      this.token = token.value

      if (token.value) {
        this.user = {
          email: 'demo@admin.com',
          name: 'Denis Admin',
        }
      }
    },

    logout() {
      const token = useCookie<string | null>('auth_token', {
        default: () => null,
      })

      token.value = null
      this.token = null
      this.user = null
      navigateTo('/login')
    },
  },
})