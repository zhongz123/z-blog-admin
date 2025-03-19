<script setup lang="ts">
import { useRouter } from 'vue-router'

const avatarUrl = ref<string>('https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png')

const router = useRouter()
const handleLoginOut = () => {
  // 退出登录
  router.push('/login')
  // 清除token
  // 跳转登录页
}
</script>

<template>
  <el-dropdown placement="bottom">
    <el-avatar :src="avatarUrl" />
    <template #dropdown>
      <el-dropdown-menu>
        <el-dropdown-item @click="handleLoginOut">退出登录</el-dropdown-item>
      </el-dropdown-menu>
    </template>
  </el-dropdown>
</template>

<style scoped lang="scss">
.el-avatar {
  cursor: pointer;
}
</style>

