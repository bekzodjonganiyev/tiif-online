export interface ICategory {
  id: number
  name: string
  payment_required: boolean
  cv_required: boolean
  accreditation_required: boolean
  session_required: boolean
  direction_required: boolean
  show_in_register: boolean
}

export class RegisterDTO {
  category_id!: number
  direction_id!: number
  session_id!: number
  first_name: string = ""
  middle_name: string = ""
  last_name: string = ""
  email: string = ""
  phone: string = ""
  place_of_birth: string = ""
  living_address: string = ""
  date_of_birth: string = ""
  country_id!: number
  gender: string = ""
  organization: string = ""
  position: string = ""
  passport_id: string = ""
  photo_passport: any
  photo_participant: any
  cv: any
  accreditation_cert: any
}
