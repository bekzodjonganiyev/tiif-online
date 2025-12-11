import { SessionParamsDto, type ISession } from "@/modules/session"

export const useSessionStore = defineStore("measurement", () => {
  const listState = createListState<ISession>()
  const params = createListParams<SessionParamsDto>(new SessionParamsDto())

  return { ...listState, params }
})
