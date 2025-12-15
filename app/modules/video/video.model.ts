declare global {
  interface IModal {
    video: number
  }
}

export interface IVideo {
  id: number
  video_url: string
  status: boolean
}

export class VideoDTO {
  id!: number
  video_url: string = ""
  status: boolean = true

  constructor(data?: Partial<IVideo>) {
    if (data) {
      Object.assign(this, data)
    }
  }
}

export class VideoParamsDTO {
  video_url: string = ""
}
