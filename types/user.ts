export interface User {
  id: number
  firstName: string
  lastName: string
  maidenName?: string
  email: string
  phone?: string
  image?: string
  role?: 'admin' | 'manager' | 'user'
  status?: 'active' | 'inactive'
  company?: {
    title?: string
    department?: string
  }
  birthDate?: string
}

export interface UsersResponse {
  users: User[]
  total: number
  skip: number
  limit: number
}