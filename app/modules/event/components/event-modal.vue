<script setup lang="ts">
import { VueDatePicker as UiDatePicker } from "@vuepic/vue-datepicker"

import { EventDTO } from "@/modules/event"
import { useEventService } from "@/modules/event"

const { t } = useI18n()
const { required, numeric, minValue } = useRule()

const service = useEventService()

const editing = ref(false)
const loading = ref(false)
const form = ref<EventDTO>(new EventDTO())

const isDateTimeValid = (value: string) => /^\d{4}-\d{2}-\d{2}\s\d{2}:\d{2}:\d{2}$/.test(value)

const rules = computed(() => ({
  title: { required },
  year: { required, numeric, minValue: minValue(1900) },
  short_year: { required, numeric, minValue: minValue(1) },
  start_date: { required, isDateTimeValid },
  end_date: { required, isDateTimeValid },
  registration_open: { required, isDateTimeValid },
  registration_close: { required, isDateTimeValid },
  early_price: { required, numeric, minValue: minValue(0) }
}))

const label = computed(() => (editing.value ? t("actions.edit") : t("actions.add")))

const { hasError, vuelidate } = useValidate(form, rules)

const onBeforeShow = (id?: number) => {
  if (id) {
    editing.value = true
    service.getEvent(id, form, loading)
  }
}

const onHide = () => {
  editing.value = false
  loading.value = false
  form.value = new EventDTO()
  vuelidate.value.$reset()
}

const onSave = async () => {
  const isValid = await vuelidate.value.$validate()
  if (isValid) service.saveEvent(form, loading)
}
</script>

<template>
  <ui-modal
    id="event"
    size="xl"
    :loading="loading"
    :label="label"
    :close-on-backdrop="false"
    @before-show="onBeforeShow"
    @hide="onHide"
  >
    <div class="grid gap-4 p-4 md:grid-cols-2 lg:grid-cols-4">
      <ui-form-group v-bind="hasError('title')" class="col-span-4" required :label="$t('labels.event_title')">
        <ui-input v-model="form.title" :placeholder="$t('labels.event_title')" />
      </ui-form-group>

      <ui-form-group v-bind="hasError('year')" required :label="$t('labels.year')">
        <ui-date-picker
          v-model="form.year"
          auto-apply
          :formats="{ input: 'yyyy', preview: 'yyyy' }"
          :placeholder="$t('labels.year')"
          :enable-time-picker="false"
          :year-picker="true"
          :dark="isDark"
        />
      </ui-form-group>
      <ui-form-group v-bind="hasError('short_year')" required :label="$t('labels.short_year')">
        <ui-date-picker
          v-model="form.short_year"
          auto-apply
          :formats="{ input: 'yyyy', preview: 'yyyy' }"
          :placeholder="$t('labels.short_year')"
          :enable-time-picker="false"
          :year-picker="true"
          :dark="isDark"
        />
      </ui-form-group>

      <ui-form-group v-bind="hasError('early_price')" required :label="$t('labels.early_price')">
        <ui-input v-model="form.early_price" type="number" step="0.01" :placeholder="$t('labels.early_price')" />
      </ui-form-group>

      <ui-form-group v-bind="hasError('start_date')" required :label="$t('labels.start_date')">
        <ui-date-picker
          v-model="form.start_date"
          auto-apply
          :formats="{ input: 'yyyy-MM-dd', preview: 'yyyy-MM-dd' }"
          :placeholder="$t('labels.start_date')"
          :enable-time-picker="false"
          :dark="isDark"
        />
      </ui-form-group>

      <ui-form-group v-bind="hasError('end_date')" required :label="$t('labels.end_date')">
        <ui-date-picker
          v-model="form.end_date"
          auto-apply
          :formats="{ input: 'yyyy-MM-dd', preview: 'yyyy-MM-dd' }"
          :placeholder="$t('labels.end_date')"
          :enable-time-picker="false"
          :dark="isDark"
        />
      </ui-form-group>

      <ui-form-group v-bind="hasError('registration_open')" required :label="$t('labels.registration_open')">
        <ui-date-picker
          v-model="form.end_date"
          auto-apply
          :formats="{ input: 'yyyy-MM-dd', preview: 'yyyy-MM-dd' }"
          :placeholder="$t('labels.registration_open')"
          :enable-time-picker="false"
          :dark="isDark"
        />
      </ui-form-group>

      <ui-form-group v-bind="hasError('registration_close')" required :label="$t('labels.registration_close')">
        <ui-date-picker
          v-model="form.registration_close"
          auto-apply
          :formats="{ input: 'yyyy-MM-dd', preview: 'yyyy-MM-dd' }"
          :placeholder="$t('labels.registration_close')"
          :enable-time-picker="false"
          :dark="isDark"
        />
      </ui-form-group>

      <ui-form-group v-bind="hasError('late_price')" :label="$t('labels.late_price')">
        <ui-input v-model="form.late_price" type="number" step="0.01" :placeholder="$t('labels.late_price')" />
      </ui-form-group>

      <ui-form-group
        v-bind="hasError('late_price_start')"
        :required="!!form.late_price"
        :label="$t('labels.late_price_start')"
      >
        <ui-date-picker
          v-model="form.late_price_start"
          auto-apply
          :formats="{ input: 'yyyy-MM-dd', preview: 'yyyy-MM-dd' }"
          :placeholder="$t('labels.late_price_start')"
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
