<script setup lang="ts">
import { useUserService } from "@/modules/user"
import { UserPasswordDTO } from "@/modules/user"

const { required, minLength, sameAs } = useRule()
const { changeUserPassword } = useUserService()

const loading = ref(false)
const form = ref(new UserPasswordDTO())

const rules = ref({
  oldPassword: { required, minLength: minLength(8) },
  newPassword: { required, minLength: minLength(8) },
  confirmPassword: {
    required,
    minLength: minLength(8),
    sameAs: sameAs(
      computed(() => form.value.newPassword),
      "new password"
    )
  }
})

const { vuelidate, hasError } = useValidate(form, rules)

const onCancel = () => {
  form.value = new UserPasswordDTO()
  vuelidate.value?.$reset()
}

const onSave = async () => {
  const isValid = await vuelidate.value?.$validate()
  if (isValid) changeUserPassword(form, loading).then(onCancel)
}

onMounted(() => onCancel())
</script>

<template>
  <section class="p-4">
    <div class="app-container">
      <div class="mb-6 grid grid-cols-1 gap-6 md:grid-cols-3">
        <div>
          <h3 class="font-bold">{{ $t("labels.password") }}</h3>

          <p class="text-sm text-gray-500 dark:text-gray-400">{{ $t("messages.info.password") }}</p>

          <p class="text-sm text-warning-600">
            {{ $t("messages.warning.password") }}
          </p>
        </div>

        <ui-card class="p-6 md:col-span-2 md:p-8">
          <div class="mb-6 grid gap-4 md:gap-6">
            <ui-form-group v-bind="hasError('oldPassword')" :label="$t('labels.current_password')">
              <ui-input-group>
                <template #before>
                  <icon class="ml-0.5 text-lg text-gray-400" name="lucide:lock" />
                </template>

                <ui-password-input v-model="form.oldPassword" autocomplete="new-password" />
              </ui-input-group>
            </ui-form-group>

            <ui-form-group v-bind="hasError('newPassword')" :label="$t('labels.new_password')">
              <ui-input-group>
                <template #before>
                  <icon class="ml-0.5 text-lg text-gray-400" name="lucide:lock" />
                </template>

                <ui-password-input v-model="form.newPassword" autocomplete="new-password" />
              </ui-input-group>
            </ui-form-group>

            <ui-form-group v-bind="hasError('confirmPassword')" :label="$t('labels.confirm_password')">
              <ui-input-group>
                <template #before>
                  <icon class="ml-0.5 text-lg text-gray-400" name="lucide:lock" />
                </template>

                <ui-password-input v-model="form.confirmPassword" autocomplete="new-password" />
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
