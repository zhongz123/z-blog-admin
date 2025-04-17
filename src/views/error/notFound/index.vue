<script setup lang="ts">
defineOptions({
  name: 'NotFound'
})
</script>

<template>
  <div class="not-found-box">
    <zc-svg-icon name="404" size="500px" />
    <el-button type="primary" @click="$router.push('/')">回到首页</el-button>
  </div>
</template>

<style scoped lang="scss">
.not-found-box {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  height: 100%;
  width: 100%;
  background-color: #f0f0f0;
}
</style>

