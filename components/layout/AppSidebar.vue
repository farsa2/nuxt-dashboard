<template>
  <aside class="border-r border-slate-200 bg-white px-4 py-6 dark:border-slate-800 dark:bg-slate-900">
    <div class="mb-8 flex items-center gap-3 px-2">
      <div class="flex h-10 w-10 items-center justify-center rounded-2xl bg-slate-900 text-sm font-bold text-white dark:bg-white dark:text-slate-900">
        ND
      </div>
      <div>
        <p class="text-sm font-semibold">Nuxt Dashboard</p>
        <p class="text-xs text-slate-500 dark:text-slate-400">Admin panel demo</p>
      </div>
    </div>

    <nav class="space-y-2">
      <NuxtLink to="/" class="block rounded-xl px-3 py-2 text-sm hover:bg-slate-100 dark:hover:bg-slate-800">Overview</NuxtLink>
      <NuxtLink to="/users" class="block rounded-xl px-3 py-2 text-sm hover:bg-slate-100 dark:hover:bg-slate-800">Users</NuxtLink>
    </nav>
  </aside>
</template>