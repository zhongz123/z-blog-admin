<script setup lang="ts">
import Avatar from './components/Avatar.vue'
import Collapse from './components/Collapse.vue'
</script>

<template>
  <div class="layout-header">
    <div class="left-panel">
      <Collapse />
    </div>
    <div class="right-panel">
      <Avatar />
    </div>
  </div>
</template>

<style scoped lang="scss">
.layout-header {
  width: 100%;
  height: 100%;
  border-bottom: 1px solid var(--el-border-color);
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 20px;
}
</style>
