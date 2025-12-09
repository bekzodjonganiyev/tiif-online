export interface IBanner {
  id: number
  image: string
}

export interface IWhyUs {
  id: number
  value: string
  description: string
  icon: string
}

export interface ICompletedProjectList {
  id: number
  title: string
  slug?: string
  image: string
  date: string
}

export interface ICompletedProject {
  id: number
  title: string
  slug: string
  meta_description: string
  meta_keywords: string
  address: string
  description: string
  stats: IPlanStat[]
  images: string[]
  date: string
}

export interface ITestimonialList {
  id?: number
  full_name: string
  build_plan: string
  review: string
  image: string
}

interface IPlanStat {
  title: string
  value: string
}

export interface IPlanList {
  id: number
  title: string
  slug?: string
  stats: IPlanStat[]
  image: string
  document: string
}

export interface IPlan {
  id: number
  title: string
  slug: string
  price: string
  description: string
  stats: IPlanStat[]
  document: string
  images: string[]
}

export interface IBlogList {
  id: number
  title: string
  slug?: string
  description: string
  image: string
  views: number
  date: string
}

export interface IBlog {
  id: number
  title: string
  slug: string
  description: string
  images: string[]
  views: number
  date: string
}

export interface IAboutValue {
  title: string
  value: string
  icon?: string
  class?: string
}

export interface IAboutStats {
  title: string
  value: number
  suffix?: string
  currentValue?: number
}

export interface IAboutUs {
  desc: string
  stats: IAboutStats[]
  values: IAboutValue[]
  image_1: string
  image_2: string
}

export interface IContact {
  main_title: string
  slogan: string
  meta_keywords: string
  meta_description: string
  phone_1: string
  phone_2: string
  email: string
  address: string
  schedule: string
  location: {
    lat: number
    lng: number
  }
  telegram: string
  instagram: string
  facebook: string
  youtube: string
}
