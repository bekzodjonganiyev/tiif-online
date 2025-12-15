<script setup lang="ts">
import { VueDatePicker as UiDatePicker } from "@vuepic/vue-datepicker"

import { AgendaDTO } from "@/modules/agenda"
import { useAgendaService } from "@/modules/agenda"

const { t } = useI18n()
const { required, numeric, minValue } = useRule()

const service = useAgendaService()

const editing = ref(false)
const loading = ref(false)
const form = ref<AgendaDTO>(new AgendaDTO())

const rules = computed(() => ({
  title: { required },
  day: { required },
  document: { required, numeric },
  sort: { required, numeric, minValue: minValue(1) }
}))

const label = computed(() => (editing.value ? t("actions.edit") : t("actions.add")))

const { hasError, vuelidate } = useValidate(form, rules)

const onBeforeShow = (id?: number) => {
  if (id) {
    editing.value = true
    service.getAgenda(id, form, loading)
  }
}

const onHide = () => {
  editing.value = false
  loading.value = false
  form.value = new AgendaDTO()
  vuelidate.value.$reset()
}

const onSave = async () => {
  const isValid = await vuelidate.value.$validate()
  if (isValid) service.saveAgenda(form, loading)
}
</script>

<template>
  <ui-modal
    id="agenda"
    size="md"
    :loading="loading"
    :label="label"
    :close-on-backdrop="false"
    @before-show="onBeforeShow"
    @hide="onHide"
  >
    <div class="grid gap-4 p-4 md:grid-cols-2">
      <ui-form-group v-bind="hasError('title')" class="md:col-span-2" required :label="$t('labels.agenda_title')">
        <ui-input v-model="form.title" :placeholder="$t('labels.agenda_title')" />
      </ui-form-group>

      <ui-form-group v-bind="hasError('day')" required :label="$t('labels.day')">
        <ui-date-picker v-model="form.document" :placeholder="$t('labels.day')" />
      </ui-form-group>

      <ui-form-group v-bind="hasError('sort')" required :label="$t('labels.sort_order')">
        <ui-input v-model.number="form.sort" type="number" :placeholder="$t('labels.sort_order')" />
      </ui-form-group>

      <ui-form-group
        v-bind="hasError('document')"
        class="md:col-span-2"
        required
        :label="$t('labels.document')"
      ></ui-form-group>
    </div>

    <template #footer="{ hide }">
      <div class="ui-modal-footer">
        <ui-button variant="flat" color="secondary" :label="$t('actions.cancel')" @click="hide" />
        <ui-button :label="$t('actions.save')" :loading="loading" @click="onSave" />
      </div>
    </template>
  </ui-modal>
</template>
