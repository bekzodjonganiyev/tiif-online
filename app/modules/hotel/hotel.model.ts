declare global {
  interface IModal {
    hotel: number
  }
}

export interface IHotel {
  id: number
  name: string
  url: string
  city: number
  promo_code: string
  image: { url: string; id: number }
  sort: number
  status: boolean
}

export class HotelDTO {
  id!: number
  name: string = ""
  desc: string = ""
  url: string = ""
  city: string = ""
  promo_code: string = ""
  image: any
  sort: number = 0
  status: boolean = false

  constructor(data?: Partial<IHotel>) {
    if (data) {
      Object.assign(this, data)
      this.image = data.image
    }
  }
}

export interface IHotelImage {
  id: number
  url: string
  isLocal: boolean
  file?: File | null
}

export class HotelParamsDTO {
  title: string = ""
}
