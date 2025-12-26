<script setup lang="ts">
import CategoryImage from "./category-image.vue"
import { CategoryDTO } from "@/modules/category"
import { useCategoryService, useCategoryStore } from "@/modules/category"

const { t } = useI18n()
const { required, requiredIf } = useRule()

const service = useCategoryService()
const store = useCategoryStore()
const { image } = storeToRefs(store)

const editing = ref(false)
const loading = ref(false)
const form = ref<CategoryDTO>(new CategoryDTO())

const rules = computed(() => ({
  name: { required },
  payment_required: { required }, // Boolean fields should generally be present/required
  cv_required: { required },
  accreditation_required: { required },
  session_required: { required },
  direction_required: { required },
  show_in_register: { required },
  status: { required: requiredIf(() => editing.value) }
}))

const label = computed(() => (editing.value ? t("actions.edit") : t("actions.add")))

const { hasError, vuelidate } = useValidate(form, rules)

const onBeforeShow = (id?: number) => {
  if (id) {
    editing.value = true
    service.getCategory(id, form, loading)
  }
}

const onHide = () => {
  editing.value = false
  loading.value = false
  image.value = { id: 0, url: "", isLocal: false, file: null }
  form.value = new CategoryDTO()
  vuelidate.value.$reset()
}

const onSave = async () => {
  const isValid = await vuelidate.value.$validate()
  if (isValid) service.saveCategory(form, loading)
}
</script>

<template>
  <ui-modal
    id="category"
    size="md"
    :loading="loading"
    :label="label"
    :close-on-backdrop="false"
    @before-show="onBeforeShow"
    @hide="onHide"
  >
    <div class="grid gap-4 p-4 md:grid-cols-2">
      <category-image :label="$t('labels.category_image')" />

      <ui-form-group v-bind="hasError('name')" class="md:col-span-2" required :label="$t('labels.type_title')">
        <ui-input v-model="form.name" :placeholder="$t('labels.type_title')" />
      </ui-form-group>

      <ui-form-group v-bind="hasError('payment_required')" :label="$t('labels.payment_required')">
        <ui-switch
          v-model="form.payment_required"
          :label="form.payment_required ? $t('labels.yes') : $t('labels.no')"
        />
      </ui-form-group>

      <ui-form-group v-bind="hasError('cv_required')" :label="$t('labels.cv_required')">
        <ui-switch v-model="form.cv_required" :label="form.cv_required ? $t('labels.yes') : $t('labels.no')" />
      </ui-form-group>

      <ui-form-group v-bind="hasError('accreditation_required')" :label="$t('labels.accreditation_required')">
        <ui-switch
          v-model="form.accreditation_required"
          :label="form.accreditation_required ? $t('labels.yes') : $t('labels.no')"
        />
      </ui-form-group>

      <ui-form-group v-bind="hasError('session_required')" :label="$t('labels.session_required')">
        <ui-switch
          v-model="form.session_required"
          :label="form.session_required ? $t('labels.yes') : $t('labels.no')"
        />
      </ui-form-group>

      <ui-form-group v-bind="hasError('direction_required')" :label="$t('labels.direction_required')">
        <ui-switch
          v-model="form.direction_required"
          :label="form.direction_required ? $t('labels.yes') : $t('labels.no')"
        />
      </ui-form-group>

      <ui-form-group v-bind="hasError('show_in_register')" :label="$t('labels.show_in_register')">
        <ui-switch
          v-model="form.show_in_register"
          :label="form.show_in_register ? $t('labels.yes') : $t('labels.no')"
        />
      </ui-form-group>

      <ui-form-group v-if="editing" v-bind="hasError('status')" :label="$t('labels.status')">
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
