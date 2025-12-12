import { EventParamsDTO, type IEventList } from "@/modules/event"

export const useEventStore = defineStore("event", () => {
  const listState = createListState<IEventList>()
  const params = createListParams<EventParamsDTO>(new EventParamsDTO())

  return { ...listState, params }
})
