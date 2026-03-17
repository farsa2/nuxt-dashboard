export default defineNuxtRouteMiddleware((to) => {
  const token = useCookie<string | null>('auth_token', {
    default: () => null,
  })

  if (to.path !== '/login' && !token.value) {
    return navigateTo('/login')
  }

  if (to.path === '/login' && token.value) {
    return navigateTo('/')
  }
})