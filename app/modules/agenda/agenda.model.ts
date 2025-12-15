declare global {
  interface IModal {
    agenda: number
  }
}

export interface IAgenda {
  id: number
  title: string
  day: string
  document: any
  sort: number
  status: boolean
}

export class AgendaDTO {
  id!: number
  title: string = ""
  day: string = ""
  document: any
  sort!: number
  status: boolean = false

  constructor(data?: IAgenda) {
    if (data) {
      this.id = data.id
      this.title = data.title
      this.day = data.day
      this.document = data.document
      this.sort = data.sort
      this.status = data.status
    }
  }
}

export class AgendaParamsDto {
  title: string = ""
}
