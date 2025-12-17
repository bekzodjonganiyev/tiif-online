import axios from "axios"
import type { AxiosResponse } from "axios"

const addExtraMethods = (axiosInstance: Record<string, any>) => {
  const methods = ["request", "delete", "get", "head", "options", "post", "put", "patch"]
  const axiosExtra: Record<string, any> = {}

  for (const method of methods) {
    axiosExtra["$" + method] = function (...args: any[]) {
      return this[method](...args).then((res: AxiosResponse) => res && res.data)
    }
  }

  for (const key in axiosExtra) axiosInstance[key] = axiosExtra[key].bind(axiosInstance)
}

export default defineNuxtPlugin(() => {
  const { $i18n, $toast } = useNuxtApp()

  const options = {
    baseURL: "/gateway",
    withCredentials: true,
    headers: {
      accept: "*/*",
      contentType: "application/json"
    }
  }

  const http = axios.create(options)
  addExtraMethods(http)

  http.interceptors.request.use(
    (config) => {
      config.headers = config.headers || {}
      config.headers["Accept-Language"] = $i18n.locale.value

      const isAdminPath = location.pathname.startsWith("/admin") || location.pathname.startsWith("/auth/admin")
      const tokenKey = isAdminPath ? "admin_token" : "token"

      console.log(tokenKey)

      const headerToken = config.headers["Authorization"]
      const token = localStorage.getItem(tokenKey)
      if (!headerToken && token) config.headers["Authorization"] = `Bearer ${token}`

      return config
    },
    (error) => {
      console.error(error)
      return Promise.reject(error)
    }
  )

  http.interceptors.response.use(
    (response) => {
      const { code, description } = response?.data?.result || {}

      if (code && code.toLowerCase() !== "ok") {
        const result = description?.split("_")
        if (result?.length > 1) $toast.error($i18n.t(`messages.error.${description}`))
        else $toast.error(description)
        return Promise.reject(response)
      }

      return response
    },
    (error) => {
      const { description } = error?.response?.data?.result || {}

      const status: Record<number, string> = {
        401: $i18n.t("messages.error.unauthorized"),
        403: $i18n.t("messages.error.forbidden")
      }

      if (description?.length) $toast.error($i18n.t(`messages.error.${description}`))
      else if (error.response?.status) $toast.error(status[error.response.status]!)

      return Promise.reject(error.response)
    }
  )

  return { provide: { http } }
})
