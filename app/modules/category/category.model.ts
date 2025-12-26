declare global {
  interface IModal {
    category: number
  }
}

export interface ICategory {
  id: number
  name: string
  icon: { url: string; id: number }
  payment_required: boolean
  cv_required: boolean
  accreditation_required: boolean
  session_required: boolean
  direction_required: boolean
  show_in_register: boolean
  status: boolean
}

export interface ICategoryList {
  id: number
  name: string
  status: boolean
  icon: { url: string; id: number }
}

export class CategoryDTO {
  id!: number
  name: string = ""
  icon: any
  payment_required: boolean = false
  cv_required: boolean = false
  accreditation_required: boolean = false
  session_required: boolean = false
  direction_required: boolean = false
  show_in_register: boolean = false
  status: boolean = false

  constructor(data?: Partial<ICategory>) {
    if (data) {
      Object.assign(this, data)
      this.icon = data.icon
    }
  }
}

export interface ICategoryImage {
  id: number
  url: string
  isLocal: boolean
  file?: File | null
}

export class CategoryParamsDTO {
  title: string = ""
}
