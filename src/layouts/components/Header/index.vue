<script setup lang="ts">
import Avatar from './components/Avatar.vue'
import Collapse from './components/Collapse.vue'
import FullScreen from './components/FullScreen.vue'
import Theme from './components/Theme.vue'
</script>

<template>
  <div class="layout-header">
    <div class="left-panel">
      <Collapse />
    </div>
    <div class="right-panel">
      <FullScreen />
      <Theme />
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

  .right-panel {
    display: flex;
    align-items: center;
    gap: 5px;
  }
}
</style>
