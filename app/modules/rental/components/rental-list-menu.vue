<script setup lang="ts">
import { useRentalService } from "@/modules/rental"

interface IProps {
  id: number
  name: string
}

const props = defineProps<IProps>()

const modal = useModal()

const { deleteRental } = useRentalService()

const showRentalModal = () => {
  modal.show("rental", props.id)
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
        @click="showRentalModal"
      />

      <ui-icon-button
        size="sm"
        variant="white"
        color="danger"
        icon-class="text-xl"
        icon-name="lucide:trash-2"
        :label="$t('actions.deactivate')"
        @click="deleteRental(id)"
      />
    </ui-button-group>
  </div>
</template>
