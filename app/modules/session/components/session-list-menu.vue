<script setup lang="ts">
import { useSessionService } from "@/modules/session"

interface IProps {
  id: number
  name: string
}

const props = defineProps<IProps>()

const modal = useModal()

const { deleteSession } = useSessionService()

const showSessionModal = () => modal.show("session", props.id)
</script>

<template>
  <div class="flex items-center justify-end gap-2">
    <ui-button-group>
      <ui-icon-button
        size="sm"
        variant="white"
        color="secondary"
        icon-class="text-xl"
        icon-name="ph:pencil-line-duotone"
        :label="$t('actions.edit')"
        @click="showSessionModal"
      />

      <ui-icon-button
        size="sm"
        variant="white"
        color="danger"
        icon-class="text-xl"
        icon-name="lucide:trash-2"
        :label="$t('actions.deactivate')"
        @click="deleteSession(id, name)"
      />
    </ui-button-group>
  </div>
</template>
