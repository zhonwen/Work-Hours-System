<template>
  <div class="page-root">
    <div class="page-header">
      <h2 class="page-title">系统设置</h2>
    </div>

    <div class="settings-panel">
      <div class="settings-section">
        <p class="section-title">外观偏好</p>
        

        <div class="theme-grid" v-loading="loading">
          <button
            v-for="theme in themeStore.availableThemes"
            :key="theme.id"
            type="button"
            class="theme-card"
            :class="{ 'is-active': themeStore.currentThemeId === theme.id }"
            @click="handleSelectTheme(theme.id)"
          >
            <div
              class="theme-swatch"
              :class="{ 'is-light': theme.sidebarType === 'light' }"
              :style="{ backgroundColor: theme.previewColor }"
            ></div>
            <div class="theme-meta">
              <div class="theme-name">{{ theme.name }}</div>
              <div class="theme-side">{{ theme.sidebarType === 'light' ? '浅色侧栏' : '深色侧栏' }}</div>
            </div>
            <el-icon v-if="themeStore.currentThemeId === theme.id" class="check-icon"><Check /></el-icon>
          </button>
        </div>
      </div>

      <div class="settings-section menu-bg-section">
        <p class="section-title">菜单栏背景</p>
        <div class="menu-bg-row">
          <div
            class="menu-bg-preview"
            :class="{
              'is-empty': !themeStore.sidebarBgUrl,
              'is-light': themeStore.currentTheme.sidebarType === 'light'
            }"
            :style="menuPreviewStyle"
          >
            <img v-if="themeStore.sidebarBgUrl" :src="themeStore.sidebarBgUrl" alt="菜单栏背景预览" />
            <div v-if="themeStore.sidebarBgUrl" class="menu-bg-scrim"></div>
          </div>
          <div class="menu-bg-actions">
            <el-upload
              :show-file-list="false"
              :auto-upload="false"
              accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp"
              :on-change="handleMenuBgChange"
            >
              <el-button type="primary" :loading="bgUploading">上传背景图</el-button>
            </el-upload>
            <el-button :disabled="!themeStore.sidebarBgUrl || bgUploading" @click="handleClearMenuBg">
              恢复主题色
            </el-button>
            <p class="hint">支持 JPG、PNG、WEBP，不超过 2MB。仅对当前账号生效。</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { Check } from '@element-plus/icons-vue'
import { ElMessage, type UploadFile } from 'element-plus'
import { useThemeStore } from '@/stores/theme'

const themeStore = useThemeStore()
const loading = ref(false)
const bgUploading = ref(false)

const menuPreviewStyle = computed(() => {
  if (themeStore.sidebarBgUrl) return {}
  const theme = themeStore.currentTheme
  if (theme.sidebarType === 'light') {
    return { background: theme.sidebarBackground || theme.previewColor }
  }
  return {
    background: `linear-gradient(180deg, ${theme.sidebarGradientStart}, ${theme.sidebarGradientEnd})`
  }
})

const handleSelectTheme = async (themeId: string) => {
  if (themeId === themeStore.currentThemeId) return
  try {
    loading.value = true
    await themeStore.setThemeAndPersist(themeId)
    ElMessage.success(`已切换到「${themeStore.currentTheme.name}」`)
  } catch (e) {
    console.error(e)
    ElMessage.error('保存主题偏好失败')
  } finally {
    loading.value = false
  }
}

const handleMenuBgChange = async (uploadFile: UploadFile) => {
  const raw = uploadFile.raw
  if (!raw) return
  const allowed = ['image/jpeg', 'image/png', 'image/webp', 'image/jpg']
  if (raw.type && !allowed.includes(raw.type)) {
    ElMessage.error('背景仅支持 JPG、PNG、WEBP 格式')
    return
  }
  if (raw.size > 2097152) {
    ElMessage.error('背景大小不能超过 2MB')
    return
  }
  try {
    bgUploading.value = true
    await themeStore.uploadMenuBackground(raw)
    ElMessage.success('菜单栏背景已更新')
  } catch (e) {
    console.error(e)
  } finally {
    bgUploading.value = false
  }
}

const handleClearMenuBg = async () => {
  try {
    bgUploading.value = true
    await themeStore.clearMenuBackground()
    ElMessage.success('已恢复主题色')
  } catch (e) {
    console.error(e)
    ElMessage.error('恢复失败')
  } finally {
    bgUploading.value = false
  }
}

onMounted(async () => {
  try {
    loading.value = true
    await themeStore.loadPreferenceFromServer()
  } finally {
    loading.value = false
  }
})
</script>

<style scoped>
.settings-panel {
  background: var(--surface, #fff);
  border: 1px solid var(--line-1, #e5e6eb);
  border-radius: var(--radius-md, 6px);
  padding: 20px;
}

.settings-section .section-title {
  font-size: 16px;
  font-weight: 600;
  margin: 0 0 15px 0;
  line-height: 1.4;
}

.section-desc {
  margin: 0 0 16px;
  font-size: 13px;
  color: var(--text-3, #8f959e);
}

.theme-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
  gap: 12px;
}

.theme-card {
  position: relative;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 14px;
  border: 1px solid var(--line-1, #e5e6eb);
  border-radius: var(--radius-md, 6px);
  background: var(--surface, #fff);
  cursor: pointer;
  text-align: left;
  transition: border-color 0.15s, background-color 0.15s;
}

.theme-card:hover {
  border-color: var(--primary, #3370fe);
  background: #eaf3ff;
}

.theme-card.is-active {
  border-color: var(--primary, #3370fe);
  background: var(--primary-tint, #eef3ff);
}

.theme-swatch {
  width: 28px;
  height: 28px;
  border-radius: 6px;
  border: 1px solid rgba(0, 0, 0, 0.12);
  flex-shrink: 0;
}

.theme-swatch.is-light {
  border-color: #c9cdd4;
}

.theme-name {
  font-size: 14px;
  font-weight: 500;
  color: var(--text-1, #1f2329);
}

.theme-side {
  font-size: 12px;
  color: var(--text-3, #8f959e);
  margin-top: 2px;
}

.check-icon {
  margin-left: auto;
  color: var(--primary, #3370fe);
  font-size: 16px;
}

.menu-bg-section {
  margin-top: 28px;
  padding-top: 20px;
  border-top: 1px solid var(--line-1, #e5e6eb);
}

.menu-bg-row {
  display: flex;
  gap: 16px;
  align-items: center;
}

.menu-bg-preview {
  position: relative;
  width: 160px;
  height: 220px;
  border-radius: 8px;
  overflow: hidden;
  flex-shrink: 0;
  background: var(--sidebar-background, #1e293b);
  border: 1px solid var(--line-1, #e5e6eb);
}

.menu-bg-preview.is-empty.is-light {
  border-color: var(--sidebar-border, #e5e6eb);
}

.menu-bg-preview img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.menu-bg-scrim {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, rgba(15, 23, 42, 0.55) 0%, rgba(15, 23, 42, 0.68) 100%);
}

.menu-bg-sample {
  position: absolute;
  left: 12px;
  right: 12px;
  top: 16px;
  color: #fff;
  font-size: 14px;
  line-height: 20px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.45);
}

.menu-bg-actions {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 10px;
}

.hint {
  margin: 0;
  font-size: 12px;
  color: var(--text-3, #8f959e);
  line-height: 1.5;
}
</style>
