<script setup lang="ts">
import { requiredIf } from "@vuelidate/validators"
import { RentalDTO } from "../rental.model"
import { useRentalService } from "../rental.service"
import { useRentalStore } from "../rental.store"
import RentalImage from "./rental-image.vue"

const { t } = useI18n()
const { required, numeric, minValue } = useRule()

const { saveRental, getRental } = useRentalService()
const store = useRentalStore()
const { image } = storeToRefs(store)

const editing = ref(false)
const loading = ref(false)
const form = ref<RentalDTO>(new RentalDTO())

const rules = computed(() => ({
  name: { required },
  url: { required }, // URL validation
  with_driver: { required }, // Boolean validation
  sort: { required, numeric, minValue: minValue(1) },
  status: { required: requiredIf(() => form.value.with_driver) } // Boolean validation
}))

const label = computed(() => (editing.value ? t("actions.edit") : t("actions.add")))

const { hasError, vuelidate } = useValidate(form, rules)

const onBeforeShow = (id?: number) => {
  if (id) {
    editing.value = true
    getRental(id, form, loading)
  }
}

const onHide = () => {
  editing.value = false
  loading.value = false
  form.value = new RentalDTO()
  image.value = { id: 0, url: "", file: null, isLocal: false }
  vuelidate.value.$reset()
}

const onSave = async () => {
  const isValid = await vuelidate.value.$validate()
  if (isValid) saveRental(form, loading)
}
</script>

<template>
  <ui-modal
    id="rental"
    size="lg"
    :loading="loading"
    :label="label"
    :close-on-backdrop="false"
    @before-show="onBeforeShow"
    @hide="onHide"
  >
    <div class="grid gap-4 p-4">
      <rental-image :label="t('labels.featured_image')" />

      <ui-form-group v-bind="hasError('name')" required :label="$t('labels.service_name')">
        <ui-input v-model="form.name" :placeholder="$t('labels.service_name')" />
      </ui-form-group>

      <ui-form-group v-bind="hasError('url')" required :label="$t('labels.website_url')">
        <ui-input v-model="form.url" type="url" :placeholder="$t('labels.website_url')" />
      </ui-form-group>

      <ui-form-group v-bind="hasError('with_driver')" required :label="$t('labels.with_driver')">
        <ui-switch v-model="form.with_driver" :label="form.with_driver ? $t('labels.yes') : $t('labels.no')" />
      </ui-form-group>

      <ui-form-group v-bind="hasError('sort')" required :label="$t('labels.sort_order')">
        <ui-input v-model.number="form.sort" type="number" :placeholder="$t('labels.sort_order')" />
      </ui-form-group>

      <ui-form-group v-if="editing" v-bind="hasError('status')" required :label="$t('labels.status')">
        <ui-switch v-model="form.status" :label="form.status ? $t('labels.active') : $t('labels.inactive')" />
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
