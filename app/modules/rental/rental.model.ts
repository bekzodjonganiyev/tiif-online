declare global {
  interface IModal {
    rental: number
  }
}

export interface IRental {
  id: number
  name: string
  url: string
  image: { url: string; id: number }
  sort: number
  with_driver: boolean
  status: boolean
}
export class RentalDTO {
  id!: number
  name: string = ""
  url: string = ""
  with_driver: boolean = false
  image: any = null
  sort: number = 0
  status: boolean = false

  constructor(data?: Partial<IRental>) {
    if (data) {
      Object.assign(this, data)
      this.image = data.image
    }
  }
}

export interface IRentalImage {
  id: number
  url: string
  isLocal: boolean
  file?: File | null
}

export class RentalParamsDTO {
  title: string = ""
}
