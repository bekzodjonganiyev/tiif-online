<script setup lang="ts">
import { SpeakerDTO } from "../speaker.model"
import SpeakerImage from "./speaker-image.vue"
import { useSpeakerService, useSpeakerStore } from "@/modules/speaker"

const { t } = useI18n()
const { required, numeric, minValue, requiredIf } = useRule()

const { saveSpeaker, getSpeaker } = useSpeakerService()
const store = useSpeakerStore()
const { image } = storeToRefs(store)

const editing = ref(false)
const loading = ref(false)
const form = ref<SpeakerDTO>(new SpeakerDTO())

const rules = computed(() => ({
  full_name: { required },
  position: { required },
  organization: { required },
  sort: { required, numeric, minValue: minValue(1) },
  status: { required: requiredIf(() => editing.value) }
}))

const label = computed(() => (editing.value ? t("actions.edit") : t("actions.add")))

const { hasError, vuelidate } = useValidate(form, rules)

const onBeforeShow = (id?: number) => {
  if (id) {
    editing.value = true
    getSpeaker(id, form, loading)
  }
}

const onHide = () => {
  editing.value = false
  loading.value = false
  form.value = new SpeakerDTO()
  image.value = { id: 0, url: "", file: null, isLocal: false }
  vuelidate.value.$reset()
}

const onSave = async () => {
  const isValid = await vuelidate.value.$validate()
  if (isValid) saveSpeaker(form, loading)
}
</script>

<template>
  <ui-modal
    id="speaker"
    size="md"
    :loading="loading"
    :label="label"
    :close-on-backdrop="false"
    @before-show="onBeforeShow"
    @hide="onHide"
  >
    <div class="grid gap-4 p-4">
      <speaker-image :label="t('labels.photo')" />

      <ui-form-group v-bind="hasError('full_name')" required :label="$t('labels.full_name')">
        <ui-input v-model="form.full_name" :placeholder="$t('labels.full_name')" />
      </ui-form-group>

      <ui-form-group v-bind="hasError('position')" required :label="$t('labels.position')">
        <ui-input v-model="form.position" :placeholder="$t('labels.position')" />
      </ui-form-group>

      <ui-form-group v-bind="hasError('organization')" required :label="$t('labels.organization')">
        <ui-input v-model="form.organization" :placeholder="$t('labels.organization')" />
      </ui-form-group>

      <ui-form-group v-bind="hasError('sort')" required :label="$t('labels.sort_order')">
        <ui-input v-model.number="form.sort" type="number" :placeholder="$t('labels.sort_order')" />
      </ui-form-group>

      <ui-form-group v-if="editing" v-bind="hasError('status')" required :label="$t('labels.status')">
        <ui-switch v-model="form.status" :true-label="$t('labels.active')" :false-label="$t('labels.inactive')" />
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
