<script setup lang="ts">
import Avatar from '../components/Avatar.vue'
import FullScreen from '../components/FullScreen.vue'
import Setting from '../components/Setting.vue'
import Theme from '../components/Theme.vue'

defineOptions({
  name: 'RightPanel'
})
</script>

<template>
  <div class="right-panel">
    <Theme />
    <FullScreen />
    <Setting />
    <Avatar />
  </div>
</template>

<style scoped lang="scss">
.right-panel {
  display: flex;
  align-items: center;
  gap: 5px;
}
</style>

