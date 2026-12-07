<template>
  <div class="register-container">
    <el-card class="register-card">
      <template #header>
        <div class="card-header">
          <h2>用户注册</h2>
          <p class="subtitle">TeamChron - 统领工时管理平台</p>
        </div>
      </template>

      <!-- 注册成功提示 -->
      <div v-if="registerSuccess" class="success-box">
        <el-result icon="success" title="注册成功" sub-title="注册成功，请联系管理员进行审核">
          <template #extra>
            <el-descriptions :column="1" border class="success-info">
              <el-descriptions-item label="账号名">{{ registerData.username }}</el-descriptions-item>
              <el-descriptions-item label="显示名">{{ registerData.nickname }}</el-descriptions-item>
              <el-descriptions-item label="邮箱">{{ registerData.email }}</el-descriptions-item>
            </el-descriptions>
            <div class="notice-box">
              <el-alert
                title="温馨提示"
                type="info"
                :closable="false"
                show-icon
              >
                <template #default>
                  <p>您的账号已创建成功，但当前处于<strong style="color: #E6A23C">待审核</strong>状态。</p>
                  <p>请联系系统管理员启用您的账号后，方可正常登录。</p>
                </template>
              </el-alert>
            </div>
            <el-button type="primary" size="large" @click="goToLogin" class="action-btn">
              返回登录
            </el-button>
          </template>
        </el-result>
      </div>

      <!-- 注册表单 -->
      <el-form
        v-else
        ref="registerFormRef"
        :model="registerForm"
        :rules="registerRules"
        label-width="80px"
        size="large"
      >
        <el-form-item label="账号名" prop="username">
          <el-input
            v-model="registerForm.username"
            name="username"
            autocomplete="username"
            placeholder="请输入账号名（3-20个字符）"
            :prefix-icon="User"
            clearable
          />
        </el-form-item>

        <el-form-item label="显示名" prop="nickname">
          <el-input
            v-model="registerForm.nickname"
            name="nickname"
            autocomplete="nickname"
            placeholder="请输入显示名"
            :prefix-icon="UserFilled"
            clearable
          />
        </el-form-item>

        <el-form-item label="邮箱" prop="email">
          <el-input
            v-model="registerForm.email"
            name="email"
            autocomplete="email"
            type="email"
            placeholder="请输入邮箱地址"
            :prefix-icon="Message"
            clearable
          />
        </el-form-item>

        <el-form-item label="手机号" prop="phone">
          <el-input
            v-model="registerForm.phone"
            name="phone"
            autocomplete="tel"
            type="tel"
            placeholder="请输入手机号"
            :prefix-icon="Phone"
            clearable
          />
        </el-form-item>

        <el-form-item label="密码" prop="password">
          <el-input
            v-model="registerForm.password"
            name="password"
            autocomplete="new-password"
            type="password"
            placeholder="请输入密码（至少6位）"
            :prefix-icon="Lock"
            show-password
            clearable
          />
        </el-form-item>

        <el-form-item label="确认密码" prop="confirmPassword">
          <el-input
            v-model="registerForm.confirmPassword"
            name="confirmPassword"
            autocomplete="new-password"
            type="password"
            placeholder="请再次输入密码"
            :prefix-icon="Lock"
            show-password
            clearable
          />
        </el-form-item>

        <el-form-item label="验证码" prop="captchaCode">
          <div class="captcha-row">
            <el-input
              v-model="registerForm.captchaCode"
              placeholder="请输入验证码"
              maxlength="6"
              clearable
            />
            <img
              v-if="captchaImage"
              :src="captchaImage"
              class="captcha-image"
              alt="验证码"
              title="点击刷新验证码"
              @click="refreshCaptcha"
            />
            <el-button v-else @click="refreshCaptcha" :loading="captchaLoading">刷新</el-button>
          </div>
        </el-form-item>

        <el-form-item>
          <el-button
            type="primary"
            style="width: 100%"
            :loading="loading"
            @click="handleRegister"
          >
            注册
          </el-button>
        </el-form-item>

        <div class="login-link">
          已有账号？
          <el-link type="primary" @click="goToLogin">立即登录</el-link>
        </div>
      </el-form>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { type FormInstance, type FormRules } from 'element-plus'
import { message } from '@/utils/message'
import { User, UserFilled, Message, Phone, Lock } from '@element-plus/icons-vue'
import { getCaptcha, register, type RegisterReq } from '@/api/auth'
import { encryptPasswordWithCid } from '@/utils/rsaEncrypt'

const router = useRouter()
const registerFormRef = ref<FormInstance>()
const loading = ref(false)
const captchaLoading = ref(false)
const registerSuccess = ref(false)
const captchaCid = ref('')
const captchaPublicKey = ref('')
const captchaImage = ref('')
const registerData = ref({
  username: '',
  nickname: '',
  email: '',
  phone: ''
})

// 注册表单
const registerForm = reactive({
  username: '',
  nickname: '',
  email: '',
  phone: '',
  password: '',
  confirmPassword: '',
  captchaCode: ''
})

// 自定义验证规则
const validateConfirmPassword = (rule: any, value: any, callback: any) => {
  if (value === '') {
    callback(new Error('请再次输入密码'))
  } else if (value !== registerForm.password) {
    callback(new Error('两次输入密码不一致'))
  } else {
    callback()
  }
}

// 表单验证规则
const registerRules: FormRules = {
  username: [
    { required: true, message: '请输入账号名', trigger: 'blur' },
    { min: 3, max: 20, message: '账号名长度在 3 到 20 个字符', trigger: 'blur' },
    { pattern: /^[a-zA-Z0-9_]+$/, message: '账号名只能包含字母、数字和下划线', trigger: 'blur' }
  ],
  nickname: [
    { required: true, message: '请输入显示名', trigger: 'blur' },
    { min: 2, max: 20, message: '显示名长度在 2 到 20 个字符', trigger: 'blur' }
  ],
  email: [
    { required: true, message: '请输入邮箱', trigger: 'blur' },
    { type: 'email', message: '请输入正确的邮箱地址', trigger: 'blur' }
  ],
  phone: [
    { required: true, message: '请输入手机号', trigger: 'blur' },
    { pattern: /^1[3-9]\d{9}$/, message: '请输入正确的手机号', trigger: 'blur' }
  ],
  password: [
    { required: true, message: '请输入密码', trigger: 'blur' },
    { min: 6, max: 20, message: '密码长度在 6 到 20 个字符', trigger: 'blur' }
  ],
  confirmPassword: [
    { required: true, validator: validateConfirmPassword, trigger: 'blur' }
  ],
  captchaCode: [
    { required: true, message: '请输入验证码', trigger: 'blur' }
  ]
}

const refreshCaptcha = async () => {
  captchaLoading.value = true
  try {
    const res = await getCaptcha()
    captchaCid.value = res.cid
    captchaPublicKey.value = res.publicKey
    captchaImage.value = res.imageBase64
    registerForm.captchaCode = ''
  } catch (error) {
    console.error('获取验证码失败:', error)
    message.error('获取验证码失败')
  } finally {
    captchaLoading.value = false
  }
}

// 注册
const handleRegister = async () => {
  if (!registerFormRef.value) return

  try {
    await registerFormRef.value.validate()
    if (!captchaCid.value || !captchaPublicKey.value) {
      message.warning('请先获取验证码')
      await refreshCaptcha()
      return
    }
    loading.value = true

    const encryptedPassword = encryptPasswordWithCid(
      captchaPublicKey.value,
      registerForm.password,
      captchaCid.value
    )

    const data: RegisterReq = {
      username: registerForm.username,
      password: encryptedPassword,
      nickname: registerForm.nickname,
      email: registerForm.email,
      phone: registerForm.phone,
      cid: captchaCid.value,
      captchaCode: registerForm.captchaCode
    }

    await register(data)

    registerData.value = {
      username: registerForm.username,
      nickname: registerForm.nickname,
      email: registerForm.email,
      phone: registerForm.phone
    }
    registerSuccess.value = true

    message.success('注册成功')
  } catch (error: any) {
    if (error !== false) {
      console.error('注册失败:', error)
      await refreshCaptcha()
    }
  } finally {
    loading.value = false
  }
}

// 返回登录
const goToLogin = () => {
  router.push('/login')
}

onMounted(() => {
  refreshCaptcha()
})
</script>

<style scoped>
.register-container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 20px;
}

.register-card {
  width: 100%;
  max-width: 500px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
  border-radius: 8px;
}

.card-header {
  text-align: center;
}

.card-header h2 {
  margin: 0 0 8px 0;
  font-size: 24px;
  font-weight: 600;
  color: #333;
}

.subtitle {
  margin: 0;
  font-size: 14px;
  color: #999;
}

.success-box {
  padding: 20px 0;
}

.success-info {
  margin: 20px 0;
}

.notice-box {
  margin: 20px 0;
}

.notice-box p {
  margin: 8px 0;
  line-height: 1.6;
}

.action-btn {
  margin-top: 20px;
}

.login-link {
  text-align: center;
  margin-top: 16px;
  font-size: 14px;
  color: #666;
}

.captcha-row {
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
}

.captcha-row .el-input {
  flex: 1;
}

.captcha-image {
  height: 40px;
  width: 120px;
  border-radius: 4px;
  cursor: pointer;
  border: 1px solid #dcdfe6;
  flex-shrink: 0;
  object-fit: cover;
  background: #f5f7fa;
}

:deep(.el-form-item) {
  margin-bottom: 22px;
}

:deep(.el-input__wrapper) {
  padding: 8px 15px;
  overflow: hidden;
}

:deep(.el-input__suffix) {
  display: flex;
  align-items: center;
}

:deep(.el-result__subtitle) {
  margin-top: 10px;
}
</style>
