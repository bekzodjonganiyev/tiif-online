<script setup lang="ts">
import { kebabCase } from "lodash-es"
import type { ICategory } from "./registration.model"
import { useRegistrationStore } from "./registration.store"

const store = useRegistrationStore()
const { category, validations } = storeToRefs(store)

const selectedCategory = ref<number | undefined>(undefined)

const selectCategory = (_category: ICategory) => {
  selectedCategory.value = _category.id
  category.value = _category
  console.log(category.value)
}

const { data, pending, error } = useFetchCustom<ICategory[]>(`/event/categories`)

// Validate this step here
watch(
  () => selectedCategory.value,
  () => {
    validations.value.step_1 = !!selectedCategory.value
  }
)
</script>

<template>
  <div class="max-w-8xl">
    <template v-if="error">
      <div>{{ error.message }}</div>
    </template>

    <template v-else-if="pending"><div>Loading</div></template>

    <template v-else>
      <div class="grid grid-cols-3 place-items-center gap-10">
        <div
          v-for="value in data?.data"
          class="relative grid h-44 w-44 cursor-pointer place-items-center rounded-md bg-white/10 p-4 transition-colors duration-300 ease-linear"
          :key="value.id"
          :class="{ '!bg-secondary-400': value.id === selectedCategory }"
          @click="selectCategory(value)"
        >
          <icon
            class="text-7xl text-secondary-400 transition-colors duration-300 ease-linear"
            :class="{ '!text-white': value.id === selectedCategory }"
            :name="`category:${kebabCase(value.name)}`"
          />
          <p class="text-xl">{{ value.name }}</p>

          <icon
            v-if="value.id !== selectedCategory"
            class="absolute -bottom-[11px] rotate-180 text-3xl text-secondary-400"
            name="fig:tringle"
          />
        </div>
      </div>
    </template>
  </div>
</template>
