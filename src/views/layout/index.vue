<script setup lang="ts">
import Aside from './components/Aside/index.vue'
import Header from './components/Header/index.vue'
</script>

<template>
  <div class="common-layout">
    <el-container>
      <el-aside><Aside /></el-aside>
      <el-container>
        <el-header><Header /></el-header>
        <el-main></el-main>
      </el-container>
    </el-container>
  </div>
</template>

<style scoped lang="scss">
.common-layout {
  height: 100vh;

  .el-container {
    height: 100%;

    .el-aside {
      width: auto;
    }

    .el-header {
      padding: 0;
    }
  }
}
</style>

