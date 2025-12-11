declare global {
  interface IModal {
    session: number
  }
}

export interface ISession {
  id: number
  title: string
  date: string
  status: boolean
}

export class SessionDTO {
  id!: number
  title: string = ""
  date: string = ""
  status: boolean = false

  constructor(data?: ISession) {
    if (data) {
      console.log(data)
      this.id = data.id
      this.title = data.title
      this.date = data.date
      this.status = data.status
    }
  }
}

export class SessionParamsDto {
  title: string = ""
}
