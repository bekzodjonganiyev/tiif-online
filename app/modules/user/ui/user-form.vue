<script setup lang="ts">
import { useUserService } from "@/modules/user"
import { UserDTO } from "@/modules/user"

const { required } = useRule()
const { $adminSession } = useNuxtApp()
const { saveUser } = useUserService()

const loading = ref(false)
const form = ref(new UserDTO())

const rules = ref({
  name: { required },
  surname: { required },
  phone: { required }
})

const { vuelidate, hasError } = useValidate(form, rules)

const onCancel = () => {
  form.value = new UserDTO($adminSession.user.value)
  vuelidate.value?.$reset()
}

const onSave = async () => {
  const isValid = await vuelidate.value?.$validate()
  if (isValid) await saveUser(form, loading)
}

onMounted(() => onCancel())
</script>

<template>
  <section class="p-4">
    <div class="app-container">
      <div class="grid grid-cols-1 gap-6 md:grid-cols-3">
        <div>
          <h3 class="font-bold">{{ $t("labels.personal_information") }}</h3>
          <p class="text-sm text-gray-500 dark:text-gray-400">{{ $t("messages.info.personal_information") }}</p>
        </div>

        <ui-card class="p-6 md:col-span-2 md:p-8" :key="form.id">
          <div class="mb-6 grid gap-4 md:grid-cols-2 md:gap-6">
            <ui-form-group v-bind="hasError('name')" :label="$t('labels.first_name')">
              <ui-input-group>
                <template #before>
                  <icon class="ml-1 text-lg text-gray-400" name="lucide:type" />
                </template>

                <ui-input v-model="form.name" />
              </ui-input-group>
            </ui-form-group>

            <ui-form-group v-bind="hasError('surname')" :label="$t('labels.last_name')">
              <ui-input-group>
                <template #before>
                  <icon class="ml-1 text-lg text-gray-400" name="lucide:type" />
                </template>

                <ui-input v-model="form.surname" />
              </ui-input-group>
            </ui-form-group>

            <ui-form-group class="md:col-span-2" :label="$t('labels.email')">
              <ui-input-group>
                <template #before>
                  <icon class="ml-1 text-lg text-gray-400" name="lucide:mail" />
                </template>

                <ui-input v-model="form.email" readonly />
              </ui-input-group>
            </ui-form-group>

            <ui-form-group v-bind="hasError('phone')" class="md:col-span-2" :label="$t('labels.phone')">
              <ui-input-group>
                <template #before>
                  <icon class="ml-1 text-lg text-gray-400" name="lucide:phone" />
                </template>

                <ui-mask-input v-model="form.phone" mask="+### (##) ###-##-##" />
              </ui-input-group>
            </ui-form-group>
          </div>

          <div class="flex justify-end gap-4">
            <ui-button color="secondary" :disabled="loading" :label="$t('actions.cancel')" @click="onCancel" />
            <ui-button :label="$t('actions.save')" :loading="loading" @click="onSave" />
          </div>
        </ui-card>
      </div>
    </div>
  </section>
</template>
