<script setup lang="ts">
import LeftPanel from './left-panel/index.vue'
import RightPanel from './right-panel/index.vue'
</script>

<template>
  <div class="layout-header">
    <LeftPanel />
    <RightPanel />
  </div>
</template>

<style scoped lang="scss">
.layout-header {
  width: 100%;
  height: var(--zc-nav-height);
  border-bottom: 1px solid var(--el-border-color);
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 20px;
}
</style>
