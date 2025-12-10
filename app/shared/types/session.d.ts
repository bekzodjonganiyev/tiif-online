interface Role {
  name: string
  description: string
}

interface ISessionProfile {
  id: number
  name: string
  surname: any
  username: string
  email: string
  phone: any
  role: Role
  permission: string[]
}
