export const useFetchCustom = <T>(url: string, options?: any) => {
  const { locale } = useI18n()

  const {
    public: { apiBaseUrl }
  } = useRuntimeConfig()

  return useFetch<IResponse<T>>(`${apiBaseUrl.replace("/**", "")}${url}`, {
    headers: {
      "Accept-Language": locale
    },
    watch: [locale],
    query: options
  })
}
