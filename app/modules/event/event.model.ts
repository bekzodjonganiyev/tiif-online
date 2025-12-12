declare global {
  interface IModal {
    event: number
  }
}

export interface IEvent {
  id: number
  title: string
  year: number
  short_year: number
  start_date: string
  end_date: string
  registration_open: string
  registration_close: string
  early_price: string
  late_price: any
  late_price_start: any
  status: boolean
}

export interface IEventList {
  id: number
  title: string
  year: number
  start_date: string
  end_date: string
  registration_open: string
  registration_close: string
  early_price: string
  date: string
  status: boolean
}

export class EventDTO {
  id!: number
  title: string = ""
  year: number = 0
  short_year: number = 0
  start_date: string = ""
  end_date: string = ""
  registration_open: string = ""
  registration_close: string = ""
  early_price: number = 0
  late_price?: number = 0
  late_price_start?: string = ""

  constructor(data?: Partial<IEvent>) {
    if (data) {
      Object.assign(this, data)
    }
  }
}

export class EventParamsDTO {
  title: string = ""
}
