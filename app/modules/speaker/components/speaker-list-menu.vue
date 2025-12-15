<script setup lang="ts">
import { useSpeakerService } from "@/modules/speaker"

interface IProps {
  id: number
  name: string
}

const props = defineProps<IProps>()

const modal = useModal()

const { deleteSpeaker } = useSpeakerService()

const showSpeakerModal = () => {
  modal.show("speaker", props.id)
}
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
        @click="showSpeakerModal"
      />

      <ui-icon-button
        size="sm"
        variant="white"
        color="danger"
        icon-class="text-xl"
        icon-name="lucide:trash-2"
        :label="$t('actions.deactivate')"
        @click="deleteSpeaker(id)"
      />
    </ui-button-group>
  </div>
</template>
