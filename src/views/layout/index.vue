<script setup lang="ts">
import Header from './components/Header/index.vue'
import Menu from './components/Menu/index.vue'
</script>

<template>
  <div class="common-layout">
    <el-container>
      <el-Menu>
        <Menu />
      </el-Menu>
      <el-container>
        <el-header>
          <Header />
        </el-header>
        <el-main><RouterView /></el-main>
      </el-container>
    </el-container>
  </div>
</template>

<style scoped lang="scss">
.common-layout {
  height: 100vh;

  .el-container {
    height: 100%;

    .el-Menu {
      width: auto;
    }

    .el-header {
      padding: 0;
    }
  }
}
</style>
