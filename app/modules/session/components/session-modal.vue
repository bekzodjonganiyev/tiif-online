<script setup lang="ts">
import { VueDatePicker as UiDatePicker } from "@vuepic/vue-datepicker"

import { SessionDTO } from "../session.model"
import { useSessionService } from "../session.service"

const { t } = useI18n()
const { required } = useRule()

const { saveSession, getSession } = useSessionService()

const editing = ref(false)
const loading = ref(false)
const form = ref<SessionDTO>(new SessionDTO())

const rules = computed(() => ({
  title: { required },
  date: { required }
}))

const label = computed(() => (editing.value ? t("actions.edit") : t("actions.add")))

const { hasError, vuelidate } = useValidate(form, rules)

const onHide = () => {
  editing.value = false
  loading.value = false
  form.value = new SessionDTO()
  vuelidate.value.$reset()
}

const onSave = async () => {
  const isValid = await vuelidate.value.$validate()
  if (isValid) saveSession(form, loading)
}

const onBeforeShow = (id?: number) => {
  if (id) {
    editing.value = true
    getSession(id, form, loading)
  }
}
</script>

<template>
  <ui-modal
    id="session"
    size="md"
    :loading="loading"
    :label="label"
    :close-on-backdrop="false"
    @before-show="onBeforeShow"
    @hide="onHide"
  >
    <div class="grid gap-4 p-4">
      {{ form }}
      <ui-form-group v-bind="hasError('title')" required :label="$t('labels.session_title')">
        <ui-input v-model="form.title" :placeholder="$t('labels.session_title')" />
      </ui-form-group>

      <ui-form-group v-bind="hasError('date')" required :label="$t('labels.session_date')">
        <ui-date-picker
          v-model="form.date"
          auto-apply
          centered
          :formats="{ input: 'yyyy-MM-dd', preview: 'yyyy-MM-dd' }"
          :placeholder="$t('labels.session_date')"
          :enable-time-picker="false"
          :dark="isDark"
        />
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
