declare global {
  interface IModal {
    restaurant: number
  }
}

export interface IRestaurant {
  id: number
  image: { url: string; id: number }
  name: string
  desc: string
  instagram: string
  url: string
  city: number
  sort: number
  status: boolean
}

export class RestaurantDTO {
  id!: number
  name: string = ""
  desc: string = ""
  url: string = ""
  city: string = ""
  instagram: string = ""
  image: any
  sort: number = 1
  status: boolean = false

  constructor(data?: Partial<IRestaurant>) {
    if (data) {
      Object.assign(this, data)
      this.image = data.image
    }
  }
}

export interface IRestaurantImage {
  id: number
  url: string
  isLocal: boolean
  file?: File | null
}

export class RestaurantParamsDTO {
  title: string = ""
}
