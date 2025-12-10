<script setup lang="ts">
import "tinymce"
import "tinymce/themes/silver"
import "tinymce/skins/ui/oxide-dark/skin.css"

// Icon
import "tinymce/icons/default"

// Plugins
import "tinymce/plugins/emoticons"
import "tinymce/plugins/emoticons/js/emojis.js"
import "tinymce/plugins/table"
import "tinymce/plugins/quickbars"
import "tinymce/plugins/image"
import "tinymce/plugins/imagetools"
import "tinymce/plugins/link"
import "tinymce/plugins/preview"
import "tinymce/plugins/code"
import "tinymce/plugins/textcolor"
import "tinymce/plugins/autosave"
import "tinymce/plugins/tabfocus"
import "tinymce/plugins/autoresize"
import "tinymce/plugins/lists"
import "tinymce/plugins/advlist"
import "tinymce/plugins/fullscreen"

import type { RawEditorSettings } from "tinymce"
import Editor from "@tinymce/tinymce-vue"

const model = defineModel<string>()

const init = reactive<RawEditorSettings>({
  height: 600,

  // skin: "oxide-dark",
  // content_css: "dark",
  skin: false,
  content_css: false,
  branding: false,
  object_resizing: true,
  deprecation_warnings: false,
  quickbars_insert_toolbar: false,

  schema: "html5",
  toolbar_mode: "sliding",
  table_sizing_mode: "relative",
  content_style: "body { font-family: 'Inter', sans-serif; }",
  plugins: "quickbars emoticons table image imagetools link preview code textcolor autosave lists fullscreen advlist",
  toolbar:
    "fontsizeselect forecolor | bold italic underline strikethrough | bullist numlist | alignleft aligncenter alignright alignjustify | outdent indent | undo redo | lists advlist | table blockquote link image imagetools emoticons | code preview fullscreen"
})
</script>

<template>
  <editor v-model="model" :init="init" />
</template>
