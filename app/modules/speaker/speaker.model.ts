declare global {
  interface IModal {
    speaker: number
  }
}

export interface ISpeaker {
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

export interface ISpeakerList {
  id: number
  name: string
  status: boolean
  icon: { url: string; id: number }
}

export class SpeakerDTO {
  id!: number
  name: string = ""
  icon: any
  payment_required: boolean = false
  cv_required: boolean = false
  accreditation_required: boolean = false
  session_required: boolean = false
  show_in_register: boolean = false
  status: boolean = false

  constructor(data?: Partial<ISpeaker>) {
    if (data) {
      Object.assign(this, data)
      this.icon = data.icon
    }
  }
}

export interface ISpeakerImage {
  id: number
  url: string
  isLocal: boolean
  file?: File | null
}

export class SpeakerParamsDTO {
  title: string = ""
}
