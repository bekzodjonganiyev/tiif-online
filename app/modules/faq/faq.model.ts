declare global {
  interface IModal {
    direction: number
  }
}

export interface IDirection {
  id: number
  title: string
  status: boolean
}

export class DirectionDTO {
  id!: number
  title: string = ""
  status: boolean = true

  constructor(data?: Partial<IDirection>) {
    if (data) {
      Object.assign(this, data)
    }
  }
}

export class DirectionParamsDTO {
  title: string = ""
}
