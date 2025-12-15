declare global {
  interface IModal {
    speaker: number
  }
}

export interface ISpeaker {
  id: number
  photo: { url: string; id: number }
  full_name: string
  organization: string
  position: string
  sort: number
  status: boolean
}
export class SpeakerDTO {
  id!: number
  full_name: string = ""
  position: string = ""
  organization: string = ""
  photo: any
  sort: number = 0
  status: boolean = true

  constructor(data?: Partial<ISpeaker>) {
    if (data) {
      Object.assign(this, data)
      this.photo = data.photo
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
