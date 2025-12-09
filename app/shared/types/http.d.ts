interface IResult {
  code: string
  description: string
}

interface IPagination {
  current_page: number
  last_page: number
  per_page: number
  total: number
}

interface IResponse<T> {
  data: T
  pagination?: IPagination
  errors?: any
  status: string
  message: string
}

type ResponseContainer<T = any> = IResponse<T>
type AsyncResponseContainer<T = any> = Promise<IResponse<T>>

interface PaginationParams {
  current_page: number
  last_page: number
  per_page: number
  total: number
}
