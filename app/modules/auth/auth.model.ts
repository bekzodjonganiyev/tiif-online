export class SignInDTO {
  email: string = ""
  password: string = ""
}

export class SignUpDTO {
  name: string = ""
  email: string = ""
  password: string = ""
  confirm_password: string = ""
}

export class ForgotPasswordDTO {
  hash: string = ""
  email: string = ""
}

export class ResetPasswordDTO {
  hash: string = ""
  token: string = ""
  email: string = ""
  password: string = ""
  confirm_password: string = ""
  timestamp: number = 0
}

export interface ISignInResponse {
  access_token: string
}
