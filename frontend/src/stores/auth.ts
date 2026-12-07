import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { getUserPermissions, getUserRoles } from '@/api/auth'

/**
 * JWT Token Payload 接口
 */
interface JwtPayload {
  userId: number
  username?: string
  exp?: number
  iat?: number
}

/**
 * 角色信息接口
 */
export interface RoleInfo {
  id: number
  name: string
  code: string
  description?: string
}

/**
 * 认证状态管理 Store
 */
export const useAuthStore = defineStore('auth', () => {
  // 状态
  const token = ref<string>('')
  const userId = ref<number>(0)
  const username = ref<string>('')
  /** 显示名（nickname），界面展示优先用此字段 */
  const nickname = ref<string>('')
  const avatarUrl = ref<string>('')
  const permissions = ref<Set<string>>(new Set())
  const userRoles = ref<RoleInfo[]>([])
  /** 权限/角色是否已尝试从后端加载（成功或失败都算完成，避免守卫反复请求） */
  const authLoaded = ref(false)
  let refreshPromise: Promise<void> | null = null

  // 计算属性
  const isAuthenticated = computed(() => !!token.value)
  /** 展示用名称：显示名 → 账号名 → 用户 */
  const displayName = computed(
    () => (nickname.value || username.value || '').trim() || '用户'
  )
  const currentUser = computed(() => ({
    id: userId.value,
    username: username.value,
    nickname: nickname.value,
    avatarUrl: avatarUrl.value
  }))

  /**
   * 从 JWT Token 中解析用户信息
   */
  const parseToken = (tokenValue: string): JwtPayload | null => {
    try {
      // JWT 格式: header.payload.signature
      const parts = tokenValue.split('.')
      if (parts.length !== 3) {
        console.error('无效的 JWT token 格式')
        return null
      }

      // 解码 payload（Base64 URL 编码）
      const payload = parts[1]
        .replace(/-/g, '+')
        .replace(/_/g, '/')
      const decoded = atob(payload)
      return JSON.parse(decoded) as JwtPayload
    } catch (error) {
      console.error('解析 JWT token 失败:', error)
      return null
    }
  }

  /**
   * 设置认证信息
   */
  const setAuth = (tokenValue: string, usernameValue?: string) => {
    token.value = tokenValue
    // 换账号/重新登录后需重新拉取角色权限
    authLoaded.value = false
    permissions.value.clear()
    userRoles.value = []
    nickname.value = ''
    avatarUrl.value = ''
    refreshPromise = null

    // 解析 token 获取 userId
    const payload = parseToken(tokenValue)
    if (payload && payload.userId) {
      userId.value = payload.userId
      console.log('从 token 解析的 userId:', payload.userId)
    }

    // 设置账号名
    if (usernameValue) {
      username.value = usernameValue
    } else if (payload && payload.username) {
      username.value = payload.username
    }

    // 持久化到 localStorage
    localStorage.setItem('token', tokenValue)
    localStorage.setItem('userId', userId.value.toString())
    if (username.value) {
      localStorage.setItem('username', username.value)
    }
    localStorage.removeItem('nickname')
    localStorage.removeItem('avatarUrl')
  }

  /**
   * 清除认证信息及用户相关本地缓存
   */
  const clearAuth = () => {
    token.value = ''
    userId.value = 0
    username.value = ''
    nickname.value = ''
    avatarUrl.value = ''
    permissions.value.clear()
    userRoles.value = []
    authLoaded.value = false
    refreshPromise = null

    // 认证信息
    localStorage.removeItem('token')
    localStorage.removeItem('userId')
    localStorage.removeItem('username')
    localStorage.removeItem('nickname')
    localStorage.removeItem('avatarUrl')
    // 用户偏好与业务缓存（避免换账号残留）
    localStorage.removeItem('teamMaster_theme')
    localStorage.removeItem('recentProjects')
    localStorage.removeItem('gsms.projectStatistics.projectId')
  }

  const setNickname = (name: string) => {
    nickname.value = (name || '').trim()
    if (nickname.value) {
      localStorage.setItem('nickname', nickname.value)
    } else {
      localStorage.removeItem('nickname')
    }
  }

  const setAvatarUrl = (url: string) => {
    avatarUrl.value = url || ''
    if (avatarUrl.value) {
      localStorage.setItem('avatarUrl', avatarUrl.value)
    } else {
      localStorage.removeItem('avatarUrl')
    }
  }

  /**
   * 从 localStorage 恢复认证信息
   */
  const restoreAuth = () => {
    const savedToken = localStorage.getItem('token')
    const savedUserId = localStorage.getItem('userId')
    const savedUsername = localStorage.getItem('username')

    if (savedToken) {
      token.value = savedToken
      userId.value = savedUserId ? parseInt(savedUserId) : 0
      username.value = savedUsername || ''
      nickname.value = localStorage.getItem('nickname') || ''
      avatarUrl.value = localStorage.getItem('avatarUrl') || ''

      // 验证 token 是否有效
      const payload = parseToken(savedToken)
      if (payload && payload.exp) {
        const now = Math.floor(Date.now() / 1000)
        if (payload.exp < now) {
          console.log('Token 已过期，清除认证信息')
          clearAuth()
        }
      }
    }
  }

  /**
   * 获取当前用户ID
   */
  const getCurrentUserId = (): number => {
    return userId.value || 0
  }

  /**
   * 获取Token
   */
  const getToken = (): string => {
    return token.value
  }

  /**
   * 获取用户权限（从后端加载）
   */
  const fetchUserPermissions = async () => {
    const currentUserId = getCurrentUserId()
    if (!currentUserId) {
      console.warn('未登录，无法获取用户权限')
      return
    }

    try {
      const permissionCodes = await getUserPermissions()
      permissions.value = new Set(permissionCodes)
      console.log('用户权限加载成功:', permissions.value)
    } catch (error) {
      console.error('获取用户权限失败:', error)
      // 不清空现有权限，保持已有权限
      // permissions.value.clear()
    }
  }

  /**
   * 获取用户角色（从后端加载）
   */
  const fetchUserRoles = async () => {
    const currentUserId = getCurrentUserId()
    if (!currentUserId) {
      console.warn('未登录，无法获取用户角色')
      return
    }

    try {
      const roleCodes = await getUserRoles()
      const codes = Array.isArray(roleCodes) ? roleCodes : []
      userRoles.value = codes.map((code: string) => ({
        id: 0,
        name: code,
        code
      }))
      console.log('用户角色加载成功:', codes)
    } catch (error) {
      console.error('获取用户角色失败:', error)
      // 不清空现有角色，保持已有角色
    }
  }

  /**
   * 检查是否有指定权限
   */
  const hasPermission = (permission: string): boolean => {
    return permissions.value.has(permission)
  }

  /**
   * 检查是否有任一权限
   */
  const hasAnyPermission = (permissionList: string[]): boolean => {
    return permissionList.some(p => permissions.value.has(p))
  }

  /**
   * 检查是否有指定角色
   */
  const hasRole = (roleCode: string): boolean => {
    return userRoles.value.some(role => role.code === roleCode)
  }

  /**
   * 检查是否有任一角色
   */
  const hasAnyRole = (roleCodes: string[]): boolean => {
    return roleCodes.some(code => hasRole(code))
  }

  /**
   * 刷新权限和角色信息（并发去重，刷新后页面/守卫可复用同一次请求）
   */
  const refreshAuth = async () => {
    if (refreshPromise) {
      return refreshPromise
    }

    refreshPromise = (async () => {
      try {
        const results = await Promise.allSettled([
          fetchUserPermissions(),
          fetchUserRoles()
        ])

        if (results[0].status === 'rejected' || results[1].status === 'rejected') {
          console.warn('权限信息加载部分失败，但继续流程')
        }
      } catch (error) {
        console.error('刷新认证信息失败:', error)
      } finally {
        authLoaded.value = true
        refreshPromise = null
      }
    })()

    return refreshPromise
  }

  /**
   * 确保角色/权限已加载（刷新页面后 restoreAuth 不会拉角色，需由此补齐）
   */
  const ensureAuthLoaded = async () => {
    if (!isAuthenticated.value) return
    if (authLoaded.value) return
    await refreshAuth()
  }

  return {
    // 状态
    token,
    userId,
    username,
    nickname,
    avatarUrl,
    permissions,
    userRoles,
    authLoaded,
    // 计算属性
    isAuthenticated,
    displayName,
    currentUser,
    // 方法
    setAuth,
    clearAuth,
    setNickname,
    setAvatarUrl,
    restoreAuth,
    getCurrentUserId,
    getToken,
    parseToken,
    fetchUserPermissions,
    fetchUserRoles,
    hasPermission,
    hasAnyPermission,
    hasRole,
    hasAnyRole,
    refreshAuth,
    ensureAuthLoaded
  }
})
