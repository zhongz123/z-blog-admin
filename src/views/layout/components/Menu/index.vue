<script lang="ts" setup>
import { menusRoutes } from '@/router'
import { useSettingsStore } from '@/stores/settings'
import { toRefs } from 'vue'

const { menuCollapse } = toRefs(useSettingsStore())

console.log(menusRoutes)
</script>

<template>
  <div class="layout-menu">
    <div class="system-title">
      <zc-svg-icon name="logo" size="2em" />
      <div class="title" v-show="!menuCollapse">ZCAdmin</div>
    </div>

    <el-menu class="el-menu-vertical-demo" :collapse="menuCollapse">
      <el-sub-menu :index="menu.path" v-for="menu in menusRoutes" :key="menu.path">
        <template #title>
          <span>{{ menu.meta?.title }}</span>
        </template>
        <el-menu-item-group v-for="childMenu in menu.children" :key="childMenu.path">
          <el-menu-item :index="childMenu.path">{{ childMenu.meta?.title }}</el-menu-item>
        </el-menu-item-group>
      </el-sub-menu>
    </el-menu>
  </div>
</template>

<style scoped lang="scss">
.el-menu-vertical-demo:not(.el-menu--collapse) {
  width: 200px;
  min-height: 600px;
}

.layout-menu {
  height: 100%;
  border-right: 1px solid var(--el-menu-border-color);

  .system-title {
    height: 60px;
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 5px;

    .title {
      font-size: 22px;
      font-weight: bold;
    }
  }

  .el-menu {
    height: calc(100% - 60px);
    border-right: none;
  }
}
</style>
