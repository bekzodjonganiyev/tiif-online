<script setup lang="ts">
import { RestaurantDTO } from "../restaurant.model"
import { useRestaurantService } from "../restaurant.service"
import RestaurantImage from "./restaurant-image.vue"

const { t } = useI18n()
const { required, numeric, minValue, requiredIf } = useRule() // Assuming 'url' rule is available for validation

const { saveRestaurant, getRestaurant } = useRestaurantService()

const editing = ref(false)
const loading = ref(false)
const form = ref<RestaurantDTO>(new RestaurantDTO())

const rules = computed(() => ({
  name: { required },
  url: { required },
  city: { required },
  desc: { required },
  instagram: { required },
  sort: { required, numeric, minValue: minValue(1) },
  status: { required: requiredIf(() => editing.value) }
}))

const label = computed(() => (editing.value ? t("actions.edit") : t("actions.add")))

const { hasError, vuelidate } = useValidate(form, rules)

const onBeforeShow = (id?: number) => {
  if (id) {
    editing.value = true
    getRestaurant(id, form, loading)
  }
}

const onHide = () => {
  editing.value = false
  loading.value = false
  form.value = new RestaurantDTO()
  vuelidate.value.$reset()
}

const onSave = async () => {
  const isValid = await vuelidate.value.$validate()
  if (isValid) saveRestaurant(form, loading)
}
</script>

<template>
  <ui-modal
    id="restaurant"
    size="md"
    :loading="loading"
    :label="label"
    :close-on-backdrop="false"
    @before-show="onBeforeShow"
    @hide="onHide"
  >
    <div class="grid gap-4 p-4 md:grid-cols-2">
      <restaurant-image class="md:col-span-2" :label="$t('labels.featured_image')" />

      <ui-form-group v-bind="hasError('name')" required :label="$t('labels.restaurant_name')">
        <ui-input v-model="form.name" :placeholder="$t('labels.restaurant_name')" />
      </ui-form-group>

      <ui-form-group v-bind="hasError('city')" required :label="$t('labels.city')">
        <ui-input v-model="form.city" :placeholder="$t('labels.city')" />
      </ui-form-group>

      <ui-form-group v-bind="hasError('url')" required :label="$t('labels.website_url')">
        <ui-input v-model="form.url" type="url" :placeholder="$t('labels.website_url')" />
      </ui-form-group>

      <ui-form-group v-bind="hasError('instagram')" required :label="$t('labels.instagram_url')">
        <ui-input v-model="form.instagram" type="url" :placeholder="$t('labels.instagram_url')" />
      </ui-form-group>

      <ui-form-group v-bind="hasError('sort')" required :label="$t('labels.sort_order')">
        <ui-input v-model.number="form.sort" type="number" :placeholder="$t('labels.sort_order')" />
      </ui-form-group>

      <ui-form-group v-bind="hasError('desc')" required :label="$t('labels.description')">
        <ui-textarea v-model="form.desc" rows="4" :placeholder="$t('labels.description')" />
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
