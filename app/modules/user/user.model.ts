export class UserDTO {
  id!: number
  name: string = ""
  phone: string = ""
  email: string = ""
  surname: string = ""

  constructor(data?: UserDTO) {
    if (data) {
      this.id = data.id
      this.name = data.name
      this.phone = data.phone
      this.email = data.email
      this.surname = data.surname
    }
  }
}

export class UserPasswordDTO {
  oldPassword: string = ""
  newPassword: string = ""
  confirmPassword: string = ""
}
