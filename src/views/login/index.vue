<script setup lang="ts">
import { useSettingsStore } from '@/stores/settings'
import { Lock, User } from '@element-plus/icons-vue'

interface FormData {
  username: string
  password: string
}
const formData = ref<FormData>({
  username: '',
  password: ''
})

const { systemTitle } = toRefs(useSettingsStore())
</script>

<template>
  <div class="login-box">
    <el-row :gutter="10">
      <el-col :span="16" class="col-left">
        <zc-svg-icon name="bg-cover" size="850px" />
      </el-col>
      <el-col :span="8" class="col-right">
        <el-card class="login-form">
          <div class="system-title">
            <zc-svg-icon name="logo" size="50px" />
            <span>{{ systemTitle }}</span>
          </div>
          <el-form ref="form" :model="formData" label-width="80px">
            <el-form-item label="用户名：">
              <el-input
                :prefix-icon="User"
                v-model="formData.username"
                placeholder="请输入用户名"
                clearable
              ></el-input>
            </el-form-item>
            <el-form-item label="密码：">
              <el-input
                :prefix-icon="Lock"
                v-model="formData.password"
                placeholder="请输入密码"
                type="password"
                show-password
                clearable
              ></el-input>
            </el-form-item>
            <el-form-item>
              <el-button type="primary">登录</el-button>
            </el-form-item>
          </el-form>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<style scoped lang="scss">
.login-box {
  width: 100%;
  height: 100%;
  min-width: 1280px;
  min-height: 680px;
  background-color: rgba(240, 248, 255, 0.425);

  .el-row {
    height: 100%;

    .col-left {
      // border-right: 1px solid var(--el-border-color);
      box-shadow: var(--el-box-shadow-lighter);
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .col-right {
      height: 100%;
      display: flex;
      justify-content: center;
      align-items: center;

      .login-form {
        width: 450px;

        .system-title {
          width: 100%;
          font-size: 36px;
          font-weight: bold;
          margin-bottom: 30px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
        }
      }
    }
  }
}
</style>
