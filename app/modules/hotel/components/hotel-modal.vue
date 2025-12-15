<script setup lang="ts">
import { HotelDTO } from "../hotel.model"
import HotelImage from "./hotel-image.vue"
import { useHotelService, useHotelStore } from "@/modules/hotel"

const { t } = useI18n()
const { required, numeric, minValue, requiredIf } = useRule()

const { saveHotel, getHotel } = useHotelService()
const store = useHotelStore()
const { image } = storeToRefs(store)

const editing = ref(false)
const loading = ref(false)
const form = ref<HotelDTO>(new HotelDTO())

const rules = computed(() => ({
  name: { required },
  url: { required }, // URL validation
  city: { required },
  promo_code: { required },
  sort: { required, numeric, minValue: minValue(1) },
  status: { required: requiredIf(() => editing.value) }
}))

const label = computed(() => (editing.value ? t("actions.edit") : t("actions.add")))

const { hasError, vuelidate } = useValidate(form, rules)

const onBeforeShow = (id?: number) => {
  if (id) {
    editing.value = true
    getHotel(id, form, loading)
  }
}

const onHide = () => {
  editing.value = false
  loading.value = false
  form.value = new HotelDTO()
  image.value = { id: 0, url: "", file: null, isLocal: false }
  vuelidate.value.$reset()
}

const onSave = async () => {
  const isValid = await vuelidate.value.$validate()
  if (isValid) saveHotel(form, loading)
}
</script>

<template>
  <ui-modal
    id="hotel"
    size="md"
    :loading="loading"
    :label="label"
    :close-on-backdrop="false"
    @before-show="onBeforeShow"
    @hide="onHide"
  >
    <div class="grid gap-4 p-4">
      <hotel-image :label="$t('labels.featured_image')" />

      <ui-form-group v-bind="hasError('name')" required :label="$t('labels.hotel_name')">
        <ui-input v-model="form.name" :placeholder="$t('labels.hotel_name')" />
      </ui-form-group>

      <ui-form-group v-bind="hasError('city')" required :label="$t('labels.city')">
        <ui-input v-model="form.city" :placeholder="$t('labels.city')" />
      </ui-form-group>

      <ui-form-group v-bind="hasError('url')" required :label="$t('labels.website_url')">
        <ui-input v-model="form.url" type="url" :placeholder="$t('labels.website_url')" />
      </ui-form-group>

      <ui-form-group v-bind="hasError('promo_code')" required :label="$t('labels.promo_code')">
        <ui-input v-model="form.promo_code" :placeholder="$t('labels.promo_code')" />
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
