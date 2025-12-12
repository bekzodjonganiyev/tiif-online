<script setup lang="ts">
import { useCategoryService } from "@/modules/category"

interface IProps {
  id: number
  name: string
}

const props = defineProps<IProps>()

const modal = useModal()

const { deleteCategory } = useCategoryService()

const showCategoryModal = () => {
  modal.show("category", props.id)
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
        @click="showCategoryModal"
      />

      <ui-icon-button
        size="sm"
        variant="white"
        color="danger"
        icon-class="text-xl"
        icon-name="lucide:trash-2"
        :label="$t('actions.deactivate')"
        @click="deleteCategory(id)"
      />
    </ui-button-group>
  </div>
</template>
