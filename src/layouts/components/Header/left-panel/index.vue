<script setup lang="ts">
import Collapse from '../components/Collapse.vue'
import PageHeader from '../components/PageHeader.vue'

defineOptions({
  name: 'LeftPanel'
})
</script>

<template>
  <div class="left-panel">
    <Collapse />
    <PageHeader />
  </div>
</template>

<style scoped lang="scss">
.left-panel {
  display: flex;
  align-items: center;
  gap: 5px;
}
</style>

