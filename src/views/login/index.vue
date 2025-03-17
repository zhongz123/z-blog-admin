<script setup lang="ts">
import { useSettingsStore } from '@/stores/settings'
import { Lock, User } from '@element-plus/icons-vue'
import type { FormInstance, FormRules } from 'element-plus'

const { systemTitle } = toRefs(useSettingsStore())

interface FormData {
  username: string
  password: string
}
const formRef = ref<FormInstance>()
const formData = ref<FormData>({
  username: '',
  password: ''
})
const formRules = reactive<FormRules>({
  username: [
    { required: true, message: '请输入用户名', trigger: 'blur' },
    { min: 3, max: 10, message: '长度在 3 到 10 个字符', trigger: 'blur' }
  ],
  password: [
    { required: true, message: '请输入密码', trigger: 'blur' },
    { min: 6, max: 20, message: '长度在 6 到 20 个字符', trigger: 'blur' }
  ]
})

const handleReset = () => {
  formRef.value?.resetFields()
}
const handleLogin = async (formEl: FormInstance | undefined) => {
  if (!formEl) return
  await formEl.validate((valid, fields) => {
    if (valid) {
      console.log('submit!')
    } else {
      console.log('error submit!', fields)
    }
  })
}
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
          <el-form ref="formRef" :rules="formRules" :model="formData">
            <el-form-item prop="username">
              <el-input
                :prefix-icon="User"
                v-model="formData.username"
                placeholder="请输入用户名"
                clearable
              ></el-input>
            </el-form-item>
            <el-form-item prop="password">
              <el-input
                :prefix-icon="Lock"
                v-model="formData.password"
                placeholder="请输入密码"
                type="password"
                show-password
                clearable
                style="width: 100%"
              ></el-input>
            </el-form-item>
            <el-form-item class="login-btn">
              <el-button type="primary" @click="handleLogin(formRef)">登录</el-button>
              <el-button @click="handleReset">重置</el-button>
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
        padding: 0 20px;

        .system-title {
          width: 100%;
          font-size: 36px;
          font-weight: bold;
          margin: 20px 0 30px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
        }

        .el-input {
          height: 42px;
        }
      }
    }
  }
}

.login-btn {
  width: 100%;
  margin-top: 30px;
  :deep(.el-form-item__content) {
    display: flex;
    justify-content: flex-end;
  }
}
</style>
