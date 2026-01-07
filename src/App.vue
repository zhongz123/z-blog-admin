<script setup lang="ts">
import { useSettingsStore } from '@/stores/modules/settings'
import { storeToRefs } from 'pinia'

// 初始化系统主题颜色
const settingsStore = useSettingsStore()
const { systemThemeColor } = storeToRefs(settingsStore)
document.documentElement.style.setProperty('--el-color-primary', systemThemeColor.value)
watch(systemThemeColor, (newColor) => {
  document.documentElement.style.setProperty('--el-color-primary', newColor)
})
</script>

<template>
  <RouterView />
</template>

<style lang="scss" scoped></style>
