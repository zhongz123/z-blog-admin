<script setup lang="ts">
import Avatar from './components/Avatar.vue'
import Collapse from './components/Collapse.vue'
import FullScreen from './components/FullScreen.vue'
import PageHeader from './components/PageHeader.vue'
import Theme from './components/Theme.vue'
</script>

<template>
  <div class="layout-header">
    <div class="left-panel">
      <Collapse />
      <PageHeader />
    </div>
    <div class="right-panel">
      <Theme />
      <FullScreen />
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

  .left-panel,
  .right-panel {
    display: flex;
    align-items: center;
    gap: 5px;
  }
}
</style>
