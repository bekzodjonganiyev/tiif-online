<script setup lang="ts">
import { VideoDTO } from "@/modules/video"
import { useVideoService } from "@/modules/video"

const { t } = useI18n()
const { required, requiredIf } = useRule()

const service = useVideoService()

const editing = ref(false)
const loading = ref(false)
const form = ref<VideoDTO>(new VideoDTO())

const rules = computed(() => ({
  video_url: { required },
  status: { required: requiredIf(() => editing.value) }
}))

const label = computed(() => (editing.value ? t("actions.edit") : t("actions.add")))

const { hasError, vuelidate } = useValidate(form, rules)

const onBeforeShow = (id?: number) => {
  if (id) {
    editing.value = true
    service.getVideo(id, form, loading)
  }
}

const onHide = () => {
  editing.value = false
  loading.value = false
  form.value = new VideoDTO()
  vuelidate.value.$reset()
}

const onSave = async () => {
  const isValid = await vuelidate.value.$validate()
  if (isValid) service.saveVideo(form, loading)
}
</script>

<template>
  <ui-modal
    id="video"
    size="sm"
    :loading="loading"
    :label="label"
    :close-on-backdrop="false"
    @before-show="onBeforeShow"
    @hide="onHide"
  >
    <div class="grid gap-4 p-4">
      <ui-form-group v-bind="hasError('video_url')" required :label="$t('labels.video_url')">
        <ui-input v-model="form.video_url" :placeholder="$t('labels.video_url')" />
      </ui-form-group>
      <ui-form-group v-if="editing" v-bind="hasError('status')" required :label="$t('labels.status')">
        <ui-radio v-model="form.status" :value="true" :label="$t('labels.active')" />
        <ui-radio v-model="form.status" :value="false" :label="$t('labels.inactive')" />
      </ui-form-group>
    </div>

    <template #footer="{ hide }">
      <div class="ui-modal-footer">
        <ui-button variant="flat" color="secondary" :label="$t('actions.cancel')" @click="hide" />
        <ui-button :label="$t('actions.save')" :loading="loading" @click="onSave" />
      </div>
    </template>
  </ui-modal>
</template>
