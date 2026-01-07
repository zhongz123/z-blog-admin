<script setup lang="ts">
import { storeToRefs } from 'pinia'
import { useSettingsStore } from '@/stores/modules/settings'
import { useUserInfoStore } from '@/stores/modules/userInfo'
import { Lock, User, Monitor } from '@element-plus/icons-vue'
import { type FormInstance, type FormRules } from 'element-plus'
import { useRouter } from 'vue-router'
import LoginIllustration from './components/LoginIllustration.vue'
import ParticlesEffect from './components/ParticlesEffect.vue'

const settingsStore = useSettingsStore()
const { systemTitle } = storeToRefs(settingsStore)

interface FormData {
  username: string
  password: string
}
const formData = ref<FormData>({
  username: 'admin',
  password: '123456'
})
const formRef = ref<FormInstance>()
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

const router = useRouter()
const { userLogin } = useUserInfoStore()
const loading = ref(false)
const handleLogin = async (formEl: FormInstance | undefined) => {
  if (!formEl) return
  await formEl.validate(async valid => {
    if (valid) {
      loading.value = true
      try {
        await userLogin(formData.value)
        router.push('/')
      } finally {
        loading.value = false
      }
    }
  })
}

const getGreeting = computed(() => {
  const hour = new Date().getHours()
  if (hour < 6) return '夜深了，注意休息'
  if (hour < 9) return '早上好，开始新的一天'
  if (hour < 12) return '上午好，工作顺利'
  if (hour < 14) return '中午好，午休时间'
  if (hour < 17) return '下午好，继续加油'
  if (hour < 19) return '傍晚好，放松一下'
  return '晚上好，美好时光'
})
</script>

<template>
  <div class="login-container">
    <ParticlesEffect />
    
    <div class="content-wrapper">
      <div class="login-card glass-effect">
        <div class="card-left">
          <div class="brand-header">
            <div class="logo-circle">
              <zc-svg-icon name="logo" size="32px" />
            </div>
            <h1 class="brand-title">{{ systemTitle }}</h1>
          </div>
          
          <div class="illustration-box">
             <LoginIllustration />
          </div>

          <div class="features">
            <div class="feature-item">
              <el-icon><Monitor /></el-icon>
              <span>多端适配</span>
            </div>
            <div class="feature-item">
              <el-icon><Lock /></el-icon>
              <span>安全可靠</span>
            </div>
          </div>
        </div>

        <div class="card-right">
          <div class="form-container">
            <div class="welcome-text">
              <h3>{{ getGreeting }}</h3>
              <p>欢迎登录系统</p>
            </div>

            <el-form 
              ref="formRef" 
              :rules="formRules" 
              :model="formData"
              size="large"
              class="login-form"
            >
              <el-form-item prop="username">
                <el-input
                  v-model="formData.username"
                  placeholder="用户名"
                  :prefix-icon="User"
                  clearable
                />
              </el-form-item>
              <el-form-item prop="password">
                <el-input
                  v-model="formData.password"
                  placeholder="密码"
                  type="password"
                  show-password
                  :prefix-icon="Lock"
                  clearable
                  @keyup.enter="handleLogin(formRef)"
                />
              </el-form-item>
              
              <div class="form-actions">
                <el-button 
                  type="primary" 
                  class="submit-btn" 
                  :loading="loading"
                  @click="handleLogin(formRef)"
                  round
                >
                  <span>立即登录</span>
                </el-button>
              </div>
            </el-form>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style lang="scss">
:root {
  /* Light Mode Defaults */
  --login-bg: #f0f2f5;
  --login-card-bg: rgba(255, 255, 255, 0.85);
  --login-card-border: #ffffff;
  --login-card-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.1);
  --login-left-bg: rgba(241, 245, 249, 0.5);
  --login-left-border: rgba(226, 232, 240, 0.6);
  --login-right-bg: rgba(255, 255, 255, 0.6);
  --login-text-primary: #1e293b;
  --login-text-secondary: #64748b;
  --login-input-bg: rgba(241, 245, 249, 0.8);
  --login-input-border: rgba(226, 232, 240, 0.8);
  --login-input-hover-border: rgba(148, 163, 184, 0.5);
  --login-input-text: #0f172a;
  --login-input-placeholder: #94a3b8;
  --login-feature-bg: rgba(255, 255, 255, 0.8);
  --login-feature-border: rgba(226, 232, 240, 0.8);
  --login-logo-bg: rgba(59, 130, 246, 0.1);
  --login-logo-border: rgba(59, 130, 246, 0.2);
}

html.dark {
  /* Dark Mode Overrides */
  --login-bg: #0f172a;
  --login-card-bg: rgba(30, 41, 59, 0.7);
  --login-card-border: rgba(255, 255, 255, 0.1);
  --login-card-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);
  --login-left-bg: rgba(15, 23, 42, 0.6);
  --login-left-border: rgba(255, 255, 255, 0.05);
  --login-right-bg: rgba(30, 41, 59, 0.4);
  --login-text-primary: #f8fafc;
  --login-text-secondary: #94a3b8;
  --login-input-bg: rgba(15, 23, 42, 0.6);
  --login-input-border: rgba(255, 255, 255, 0.1);
  --login-input-hover-border: rgba(255, 255, 255, 0.2);
  --login-input-text: #f8fafc;
  --login-input-placeholder: #475569;
  --login-feature-bg: rgba(255, 255, 255, 0.05);
  --login-feature-border: rgba(255, 255, 255, 0.05);
  --login-logo-bg: rgba(59, 130, 246, 0.1);
  --login-logo-border: rgba(59, 130, 246, 0.3);
}
</style>

<style scoped lang="scss">
.login-container {
  position: relative;
  width: 100vw;
  height: 100vh;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: var(--login-bg);
  transition: background-color 0.3s ease;
}

.content-wrapper {
  position: relative;
  z-index: 10;
  width: 100%;
  padding: 20px;
  display: flex;
  justify-content: center;
}

.glass-effect {
  background: var(--login-card-bg);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border: 1px solid var(--login-card-border);
  box-shadow: var(--login-card-shadow);
}

.login-card {
  width: 1000px;
  height: 600px;
  border-radius: 24px;
  display: flex;
  overflow: hidden;
  transition: transform 0.3s, box-shadow 0.3s;
  
  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 0 30px rgba(59, 130, 246, 0.3);
  }
}

.card-left {
  flex: 1.2;
  background: var(--login-left-bg);
  padding: 40px;
  display: flex;
  flex-direction: column;
  position: relative;
  border-right: 1px solid var(--login-left-border);
  
  .brand-header {
    display: flex;
    align-items: center;
    gap: 15px;
    margin-bottom: 20px;
    
    .logo-circle {
      width: 48px;
      height: 48px;
      background: var(--login-logo-bg);
      border: 1px solid var(--login-logo-border);
      border-radius: 12px;
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 0 15px rgba(59, 130, 246, 0.2);
    }
    
    .brand-title {
      font-size: 24px;
      font-weight: 800;
      color: var(--login-text-primary);
      letter-spacing: -0.5px;
      text-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    }
  }
  
  .illustration-box {
    flex: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 20px;
  }
  
  .features {
    display: flex;
    gap: 20px;
    margin-top: auto;
    
    .feature-item {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 8px 16px;
      background: var(--login-feature-bg);
      border: 1px solid var(--login-feature-border);
      border-radius: 20px;
      font-size: 14px;
      color: var(--login-text-secondary);
      font-weight: 500;
      transition: all 0.3s;
      
      &:hover {
        background: rgba(59, 130, 246, 0.1);
        color: #60a5fa;
        border-color: rgba(59, 130, 246, 0.3);
      }
    }
  }
}

.card-right {
  flex: 1;
  background: var(--login-right-bg);
  padding: 60px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  
  .welcome-text {
    margin-bottom: 40px;
    
    h3 {
      font-size: 28px;
      font-weight: 700;
      color: var(--login-text-primary);
      margin-bottom: 8px;
      background: linear-gradient(135deg, #60a5fa 0%, #a78bfa 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }
    
    p {
      color: var(--login-text-secondary);
      font-size: 16px;
    }
  }
  
  .login-form {
    .el-input {
      --el-input-height: 56px;
      margin-bottom: 10px;
      
      :deep(.el-input__wrapper) {
        border-radius: 12px;
        background-color: var(--login-input-bg);
        box-shadow: none;
        border: 1px solid var(--login-input-border);
        transition: all 0.3s ease;
        padding-left: 20px;
        
        &.is-focus {
          background-color: var(--login-input-bg);
          border-color: #60a5fa;
          box-shadow: 0 0 0 4px rgba(96, 165, 250, 0.1);
        }
        
        &:hover:not(.is-focus) {
          border-color: var(--login-input-hover-border);
        }
        
        .el-input__inner {
          color: var(--login-input-text);
          &::placeholder {
            color: var(--login-input-placeholder);
          }
        }
      }
      
      :deep(.el-input__prefix) {
        margin-right: 10px;
        color: var(--login-text-secondary);
      }
    }
    
    .submit-btn {
      width: 100%;
      height: 56px;
      border-radius: 12px;
      font-size: 18px;
      font-weight: 600;
      background: linear-gradient(135deg, #3b82f6 0%, #2563eb 100%);
      border: none;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 10px;
      transition: all 0.3s;
      margin-top: 20px;
      
      &:hover {
        transform: translateY(-2px);
        box-shadow: 0 10px 25px -5px rgba(37, 99, 235, 0.4);
        background: linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%);
      }
      
      &:active {
        transform: translateY(0);
      }
      
      .btn-icon {
        transition: transform 0.3s;
      }
      
      &:hover .btn-icon {
        transform: translateX(5px);
      }
    }
  }
}

// Mobile Responsive
@media (max-width: 992px) {
  .login-card {
    width: 100%;
    max-width: 500px;
    flex-direction: column;
    height: auto;
  }
  
  .card-left {
    display: none;
  }
  
  .card-right {
    padding: 40px;
    background: var(--login-card-bg);
  }
}
</style>
