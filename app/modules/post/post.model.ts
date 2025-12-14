declare global {
  interface IModal {
    post: number
  }
}

export interface IPost {
  id: number
  title: string
  body: string
  image: { url: string; id: number }
  date: string
  views: number
  slug: string
  meta_desc: string
  meta_keys: string
  status: boolean
}

export interface IPostList {
  id: number
  title: string
  views: number
  image: { url: string; id: number }
  date: string
  status: boolean
}

export class PostDTO {
  id!: number
  title: string = ""
  image: any
  body: string = ""
  meta_desc: string = ""
  meta_keys: string = ""

  constructor(data?: IPost) {
    if (data) {
      this.id = data.id
      this.title = data.title
      this.image = data.image
      this.body = data.body
      this.meta_desc = data.meta_desc
      this.meta_keys = data.meta_keys
    }
  }
}

export interface IPostImage {
  id: number
  url: string
  isLocal: boolean
  file?: File | null
}

export class PostParamsDTO {
  title: string = ""
}
