declare global {
  interface IModal {
    hotel: number
  }
}

export interface IHotel {
  id: number
  name: string
  icon: { url: string; id: number }
  payment_required: boolean
  cv_required: boolean
  accreditation_required: boolean
  session_required: boolean
  show_in_register: boolean
  status: boolean
}

export interface IHotelList {
  id: number
  name: string
  status: boolean
  icon: { url: string; id: number }
}

export class HotelDTO {
  id!: number
  name: string = ""
  icon: any
  payment_required: boolean = false
  cv_required: boolean = false
  accreditation_required: boolean = false
  session_required: boolean = false
  show_in_register: boolean = false
  status: boolean = false

  constructor(data?: Partial<IHotel>) {
    if (data) {
      Object.assign(this, data)
      this.icon = data.icon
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
