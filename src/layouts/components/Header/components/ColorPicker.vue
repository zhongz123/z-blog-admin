<script setup lang="ts">
import { storeToRefs } from 'pinia'
import { useSettingsStore } from '@/stores/modules/settings'

const settingsStore = useSettingsStore()
const { systemThemeColor } = storeToRefs(settingsStore)

defineOptions({
  name: 'ColorPicker'
})

const predefineColors = ref<string[]>([
  '#1e90ff',
  '#4e6ef2',
  '#0052d9',
  '#3fb884',
  '#16baa9',
  '#07c160',
  '#009688',
  '#6954f0',
  '#7b40f2',
  '#f01414'
])
</script>

<template>
  <el-color-picker size="small" v-model="systemThemeColor" :predefine="predefineColors" />
</template>

<style scoped></style>