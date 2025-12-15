import { AgendaParamsDto, type IAgenda } from "@/modules/agenda"

export const useAgendaStore = defineStore("measurement", () => {
  const listState = createListState<IAgenda>()
  const params = createListParams<AgendaParamsDto>(new AgendaParamsDto())

  return { ...listState, params }
})
