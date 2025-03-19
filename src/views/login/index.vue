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
        <el-card class="login-form" shadow="hover">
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
            <el-form-item class="login-btn">
              <el-button type="primary" class="submit-btn">登录</el-button>
              <el-button class="reset-btn">重置</el-button>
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
  background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);

  .el-row {
    height: 100%;

    .col-left {
      box-shadow: var(--el-box-shadow-lighter);
      display: flex;
      align-items: center;
      justify-content: center;
      background-color: #fff;
      border-radius: 0 8px 8px 0;
    }

    .col-right {
      height: 100%;
      display: flex;
      justify-content: center;
      align-items: center;

      .login-form {
        width: 450px;
        border-radius: 8px;
        padding: 20px;
        transition: all 0.3s ease;

        &:hover {
          transform: translateY(-5px);
        }

        .system-title {
          width: 100%;
          font-size: 32px;
          font-weight: 600;
          margin: 20px 0 40px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 15px;
          color: var(--el-color-primary);
          letter-spacing: 1px;
        }

        .el-input {
          height: 42px;
          margin-bottom: 5px;

          :deep(.el-input__wrapper) {
            box-shadow: 0 0 0 1px #dcdfe6 inset;
            transition: all 0.2s ease;

            &:hover {
              box-shadow: 0 0 0 1px var(--el-color-primary) inset;
            }

            &.is-focus {
              box-shadow: 0 0 0 1px var(--el-color-primary) inset;
            }
          }
        }
      }
    }
  }
}

.login-btn {
  width: 100%;
  margin-top: 40px;
  :deep(.el-form-item__content) {
    display: flex;
    justify-content: flex-end;
    gap: 15px;

    .submit-btn,
    .reset-btn {
      width: 120px;
      height: 42px;
      transition: all 0.3s ease;

      &:hover {
        transform: translateY(-2px);
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
      }
    }

    .submit-btn {
      font-weight: 600;
      letter-spacing: 2px;
    }
  }
}
</style>
