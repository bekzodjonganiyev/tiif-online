<script setup lang="ts">
import { VueDatePicker as UiDatePicker } from "@vuepic/vue-datepicker"
import { VueTelInput } from "vue-tel-input"
import UiSelect from "@vueform/multiselect"

import imageDropzone from "./image-dropzone.vue"
import { useRegistrationStore } from "./registration.store"
import { RegisterDTO } from "./registration.model"
import DirectionSelect from "~/modules/direction/components/direction-select.vue"
import CountrySelect from "~/modules/country/components/country-select.vue"
import SessionSelect from "~/modules/session/components/session-select.vue"

const { required, email, requiredIf } = useRule()

const store = useRegistrationStore()
const { category } = storeToRefs(store)

const form = ref<RegisterDTO>(new RegisterDTO())

const rules = computed(() => ({
  category_id: { required },
  direction_id: { required: requiredIf(() => category.value?.direction_required!) },
  session_id: { required: requiredIf(() => category.value?.session_required!) },
  first_name: { required },
  last_name: { required },
  email: { required, email },
  phone: { required },
  date_of_birth: { required },
  country_id: { required },
  gender: { required },
  organization: { required },
  position: { required },
  passport_id: { required },
  photo_passport: { required },
  photo_participant: { required },
  cv: { required: requiredIf(() => category.value?.cv_required!) },
  accreditation_cert: { required: requiredIf(() => category.value?.accreditation_required!) }
}))

const { hasError } = useValidate(form, rules)

// const onSave = async () => {
//   const isValid = await vuelidate.value.$validate()
//   if (isValid) console.log(form.value)
// }
</script>

<template>
  <form class="grid w-full grid-cols-3 gap-8">
    <!-- First name -->
    <ui-form-group v-bind="hasError('first_name')">
      <ui-input
        v-model="form.first_name"
        class="h-11 border-none !bg-white/10 placeholder:text-white"
        placeholder="First name"
      />
    </ui-form-group>

    <!-- Middle name -->
    <ui-form-group v-bind="hasError('middle_name')">
      <ui-input
        v-model="form.middle_name"
        class="h-11 border-none !bg-white/10 placeholder:text-white"
        placeholder="Middle name"
      />
    </ui-form-group>

    <!-- Last name -->
    <ui-form-group v-bind="hasError('last_name')">
      <ui-input
        v-model="form.last_name"
        class="h-11 border-none !bg-white/10 placeholder:text-white"
        placeholder="Last name"
      />
    </ui-form-group>

    <!-- Gender -->
    <ui-form-group v-bind="hasError('gender')">
      <ui-select
        v-model="form.gender"
        class="h-11 border-none !bg-white/10"
        placeholder="Gender"
        :options="[
          { label: 'Male', value: 'male' },
          { label: 'Female', value: 'female' }
        ]"
      />
    </ui-form-group>

    <!-- DOB -->
    <ui-form-group v-bind="hasError('date_of_birth')">
      <ui-date-picker
        v-model="form.date_of_birth"
        auto-apply
        placeholder="Date of birth"
        :ui="{ input: 'h-11' }"
        :formats="{ input: 'yyyy-MM-dd', preview: 'yyyy-MM-dd' }"
        :enable-time-picker="false"
        :dark="isDark"
      />
    </ui-form-group>

    <!-- Email -->
    <ui-form-group v-bind="hasError('email')">
      <ui-input
        v-model="form.email"
        class="h-11 border-none !bg-white/10 placeholder:text-white"
        placeholder="Email address"
      />
    </ui-form-group>

    <!-- Number -->
    <ui-form-group v-bind="hasError('phone')">
      <!-- :hint="hasPhoneError ? $t('validations.phone') : ''"
      :class="{ invalid: hasPhoneError }" -->
      <vue-tel-input
        v-model="form.phone"
        auto-format
        append-to-body
        mode="international"
        :input-options="{ showDialCode: true, placeholder: 'Phone number' }"
      />
      <!-- @validate="onPhoneValidate" -->
    </ui-form-group>

    <!-- Passport number -->
    <ui-form-group v-bind="hasError('passport_id')">
      <ui-input
        v-model="form.passport_id"
        class="h-11 border-none !bg-white/10 placeholder:text-white"
        placeholder="Passport number"
      />
    </ui-form-group>

    <!-- Country -->
    <ui-form-group v-bind="hasError('country_id')">
      <country-select v-model="form.country_id" />
    </ui-form-group>

    <!-- Living address -->
    <ui-form-group v-bind="hasError('living_address')">
      <ui-input
        v-model="form.living_address"
        class="h-11 border-none !bg-white/10 placeholder:text-white"
        placeholder="Living address"
      />
    </ui-form-group>

    <!-- Place of birth -->
    <ui-form-group v-bind="hasError('place_of_birth')">
      <ui-input
        v-model="form.place_of_birth"
        class="h-11 border-none !bg-white/10 placeholder:text-white"
        placeholder="Place of birth"
      />
    </ui-form-group>

    <!-- Organization -->
    <ui-form-group v-bind="hasError('organization')">
      <ui-input
        v-model="form.organization"
        class="h-11 border-none !bg-white/10 placeholder:text-white"
        placeholder="Organization"
      />
    </ui-form-group>

    <!-- Position -->
    <ui-form-group v-bind="hasError('position')">
      <ui-input
        v-model="form.position"
        class="h-11 border-none !bg-white/10 placeholder:text-white"
        placeholder="Position"
      />
    </ui-form-group>

    <!-- Direction -->
    <ui-form-group v-if="category?.direction_required" v-bind="hasError('direction_id')">
      <direction-select v-model="form.direction_id" />
    </ui-form-group>

    <!-- Session -->
    <ui-form-group v-if="category?.session_required" v-bind="hasError('session_id')">
      <session-select v-model="form.session_id" />
    </ui-form-group>

    <!-- Image of participant -->
    <ui-form-group v-bind="hasError('first_name')" class="col-span-3">
      <image-dropzone />
    </ui-form-group>

    <!-- Passport photo -->
    <ui-form-group v-bind="hasError('first_name')" class="rounded-md bg-white/10 p-4">
      <ui-dropzone
        :accept="'image/*, application/pdf'"
        :accept-label="'Passport photo'"
        :max-size-m-b="0.2"
        :label="'Pdf'"
      />
    </ui-form-group>

    <!-- CV file -->
    <ui-form-group v-if="category?.cv_required" v-bind="hasError('first_name')" class="rounded-md bg-white/10 p-4">
      <ui-dropzone :accept="'image/*, application/pdf'" :accept-label="'CV'" :max-size-m-b="0.2" :label="'CV'" />
    </ui-form-group>

    <!-- Accrditation file -->
    <ui-form-group
      v-if="category?.accreditation_required"
      v-bind="hasError('first_name')"
      class="rounded-md bg-white/10 p-4"
    >
      <ui-dropzone
        :accept="'image/*, application/pdf'"
        :accept-label="'Accreditation'"
        :max-size-m-b="0.2"
        :label="'Accreditation'"
      />
    </ui-form-group>
  </form>
</template>

<style scoped>
.dp__theme_light {
  --dp-background-color: rgba(255, 255, 255, 0.1);
  --dp-border-color: none;
  --dp-text-color: #fff;
  --dp-icon-color: #fff;
}

:deep(.dp__input::placeholder) {
  color: #fff;
}

:deep(.multiselect-dropdown) {
  @apply bg-white/10 backdrop-blur-sm !important;
}

:deep(.multiselect-dropdown)input {
  @apply hidden !important;
}
</style>
