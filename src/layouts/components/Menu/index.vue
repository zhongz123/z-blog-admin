<script lang="ts" setup>
import { menusRoutes } from '@/router'
import { useSettingsStore } from '@/stores/settings'

const { menuCollapse, systemTitle } = toRefs(useSettingsStore())
</script>

<template>
  <div class="layout-menu">
    <div class="system-title">
      <zc-svg-icon name="logo" size="2em" />
      <div class="title" v-show="!menuCollapse">{{ systemTitle }}</div>
    </div>

    <el-menu
      unique-opened
      collapse-transition
      class="el-menu-vertical-demo"
      :collapse="menuCollapse"
      router
      :default-active="$route.path"
    >
      <template v-for="menu in menusRoutes" :key="menu.path">
        <!-- 多层级 -->
        <el-sub-menu :index="menu.path" v-if="menu.children">
          <template #title>
            <el-icon>
              <zc-svg-icon :name="menu.meta?.icons" />
            </el-icon>
            <span>{{ menu.meta?.title }}</span>
          </template>
          <el-menu-item
            v-for="childMenu in menu.children"
            :key="childMenu.path"
            :index="childMenu.path"
          >
            <zc-svg-icon :name="childMenu.meta?.icons" />
            {{ childMenu.meta?.title }}
          </el-menu-item>
        </el-sub-menu>
      </template>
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
  // border-right: 1px solid var(--el-menu-border-color);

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

    :deep(.el-sub-menu__title) {
      gap: 8px;
    }

    :deep(.el-menu-item) {
      gap: 8px;
    }

    .el-menu-item.is-active {
      background-color: var(--el-menu-hover-bg-color);
      color: var(--el-menu-text-color);
    }
  }
}
</style>
