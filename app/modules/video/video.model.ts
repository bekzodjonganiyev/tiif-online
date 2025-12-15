declare global {
  interface IModal {
    video: number
  }
}

export interface IVideo {
  id: number
  title: string
  status: boolean
}

export class VideoDTO {
  id!: number
  title: string = ""
  status: boolean = true

  constructor(data?: Partial<IVideo>) {
    if (data) {
      Object.assign(this, data)
    }
  }
}

export class VideoParamsDTO {
  title: string = ""
}
