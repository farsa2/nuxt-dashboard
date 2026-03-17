import type { User, UsersResponse } from '~/types/user'

const roleByIndex = (index: number): User['role'] => {
  if (index % 6 === 0) return 'admin'
  if (index % 3 === 0) return 'manager'
  return 'user'
}

const statusByIndex = (index: number): User['status'] => {
  return index % 4 === 0 ? 'inactive' : 'active'
}

export const getUsers = async (): Promise<User[]> => {
  const response = await $fetch<UsersResponse>('https://dummyjson.com/users?limit=24')

  return response.users.map((user, index) => ({
    ...user,
    role: roleByIndex(index + 1),
    status: statusByIndex(index + 1),
  }))
}

export const getUserById = async (id: string | number): Promise<User> => {
  const user = await $fetch<User>(`https://dummyjson.com/users/${id}`)
  const numericId = Number(id)

  return {
    ...user,
    role: roleByIndex(numericId),
    status: statusByIndex(numericId),
  }
}