savePost
<script setup lang="ts">
import PostImage from "./post-image.vue"
import { PostDTO } from "@/modules/post"
import { usePostService, usePostStore } from "@/modules/post"

const { t } = useI18n()
const { required } = useRule()

const service = usePostService()
const store = usePostStore()
const { image } = storeToRefs(store)

const editing = ref(false)
const loading = ref(false)
const form = ref<PostDTO>(new PostDTO())

const rules = computed(() => ({
  title: { required },
  body: { required },
  meta_desc: { required },
  meta_keys: { required }
}))

const label = computed(() => (editing.value ? t("actions.edit") : t("actions.add")))

const { hasError, vuelidate } = useValidate(form, rules)

const onBeforeShow = (id?: number) => {
  if (id) {
    editing.value = true
    service.getPost(id, form, loading)
  }
}

const onHide = () => {
  editing.value = false
  loading.value = false
  form.value = new PostDTO()
  image.value = { id: 0, url: "", file: null, isLocal: false }
  vuelidate.value.$reset()
}

const onSave = async () => {
  const isValid = await vuelidate.value.$validate()
  if (isValid) service.savePost(form, loading)
}
</script>

<template>
  <ui-modal
    id="post"
    size="xl"
    :loading="loading"
    :label="label"
    :close-on-backdrop="false"
    @before-show="onBeforeShow"
    @hide="onHide"
  >
    <div class="grid gap-4 p-4">
      <post-image :label="$t('labels.post_icon')" />

      <ui-form-group v-bind="hasError('title')" required :label="$t('labels.post_title')">
        <ui-input v-model="form.title" :placeholder="$t('labels.post_title')" />
      </ui-form-group>

      <ui-form-group v-bind="hasError('body')" required :label="$t('labels.post_body')">
        <client-only>
          <tinymce-editor v-model="form.body" :placeholder="$t('labels.post_body')" />
        </client-only>
      </ui-form-group>

      <ui-form-group v-bind="hasError('meta_desc')" required :label="$t('labels.meta_description')">
        <ui-textarea v-model="form.meta_desc" rows="3" :placeholder="$t('labels.meta_description')" />
      </ui-form-group>

      <ui-form-group v-bind="hasError('meta_keys')" required :label="$t('labels.meta_keywords')">
        <ui-input v-model="form.meta_keys" :placeholder="$t('labels.meta_keywords')" />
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
