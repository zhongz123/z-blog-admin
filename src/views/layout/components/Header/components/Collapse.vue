<script setup lang="ts">
import { useSettingsStore } from '@/stores/settings'
import { Expand, Fold } from '@element-plus/icons-vue'
import { toRefs } from 'vue'

const { menuCollapse } = toRefs(useSettingsStore())
const handleToggle = () => {
  menuCollapse.value = !menuCollapse.value
}
</script>

<template>
  <div class="collapse-btn">
    <div class="expand" @click="handleToggle">
      <el-icon v-if="menuCollapse"><Expand /></el-icon>
    </div>
    <div class="fold" @click="handleToggle">
      <el-icon v-if="!menuCollapse"><Fold /></el-icon>
    </div>
  </div>
</template>

<style scoped lang="scss">
.collapse-btn {
  cursor: pointer;
}
</style>

