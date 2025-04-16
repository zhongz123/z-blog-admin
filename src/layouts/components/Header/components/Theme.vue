<script setup lang="ts">
import { Moon, Sunny } from '@element-plus/icons-vue'

const isDark = useDark()
const handleToggleDark = () => {
  isDark.value = !isDark.value
}
</script>

<template>
  <el-button :icon="isDark ? Moon : Sunny" circle @click="handleToggleDark"></el-button>
</template>

<style scoped lang="scss">
.el-button {
  margin-left: 5px;
}
</style>

