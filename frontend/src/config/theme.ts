/**
 * 主题配置
 * 定义多个配色方案供用户选择
 */

export interface ThemeConfig {
  id: string
  name: string
  primaryColor: string // 主题色
  primaryLight: string // 浅色背景（用于按钮未激活状态等）
  primaryHover: string // 悬停背景色（半透明）
  primaryShadow: string // 阴影颜色（半透明）
  /** 下拉预览色块：浅色主题用侧栏底色，深色主题用主色 */
  previewColor: string
  sidebarGradientStart: string // 侧边栏渐变起始色
  sidebarGradientEnd: string // 侧边栏渐变结束色
  sidebarType: 'dark' | 'light' // 侧边栏类型：深色或浅色
  sidebarText: string // 侧边栏文字颜色
  sidebarTextHover: string // 侧边栏文字悬停颜色
  sidebarBackground: string // 侧边栏背景色（浅色主题使用）
  sidebarBorder: string // 侧边栏边框颜色
}

/**
 * 主题列表（顺序即下拉展示顺序）
 * 已去掉近重复蓝系；浅色主题 preview 用底色，避免误显成主色蓝
 */
export const themes: Record<string, ThemeConfig> = {
  默认白: {
    id: '默认白',
    name: '默认白',
    primaryColor: '#3f68c4',
    primaryLight: '#edf3ff',
    primaryHover: 'rgba(63, 104, 196, 0.14)',
    primaryShadow: 'rgba(63, 104, 196, 0.22)',
    previewColor: '#ffffff',
    sidebarGradientStart: '',
    sidebarGradientEnd: '',
    sidebarType: 'light',
    sidebarText: '#646a73',
    sidebarTextHover: '#3f68c4',
    sidebarBackground: '#ffffff',
    sidebarBorder: '#e5e6eb'
  },
  浅灰: {
    id: '浅灰',
    name: '浅灰',
    primaryColor: '#3f68c4',
    primaryLight: '#edf3ff',
    primaryHover: 'rgba(63, 104, 196, 0.14)',
    primaryShadow: 'rgba(63, 104, 196, 0.22)',
    previewColor: '#f2f5f9',
    sidebarGradientStart: '',
    sidebarGradientEnd: '',
    sidebarType: 'light',
    sidebarText: '#646a73',
    sidebarTextHover: '#3f68c4',
    sidebarBackground: '#f2f5f9',
    sidebarBorder: '#e5e6eb'
  },
  浅蓝: {
    id: '浅蓝',
    name: '浅蓝',
    primaryColor: '#3f68c4',
    primaryLight: '#eaf2ff',
    primaryHover: 'rgba(63, 104, 196, 0.14)',
    primaryShadow: 'rgba(63, 104, 196, 0.22)',
    previewColor: '#eaf2ff',
    sidebarGradientStart: '',
    sidebarGradientEnd: '',
    sidebarType: 'light',
    sidebarText: '#646a73',
    sidebarTextHover: '#3f68c4',
    sidebarBackground: '#eaf2ff',
    sidebarBorder: '#d8e5fb'
  },
  浅紫: {
    id: '浅紫',
    name: '浅紫',
    primaryColor: '#6857b8',
    primaryLight: '#f3eeff',
    primaryHover: 'rgba(104, 87, 184, 0.14)',
    primaryShadow: 'rgba(104, 87, 184, 0.22)',
    previewColor: '#f3eeff',
    sidebarGradientStart: '',
    sidebarGradientEnd: '',
    sidebarType: 'light',
    sidebarText: '#5f596c',
    sidebarTextHover: '#6857b8',
    sidebarBackground: '#f3eeff',
    sidebarBorder: '#e5dcfa'
  },
  默认蓝: {
    id: '默认蓝',
    name: '默认蓝',
    primaryColor: '#3f68c4',
    primaryLight: '#edf3ff',
    primaryHover: 'rgba(63, 104, 196, 0.22)',
    primaryShadow: 'rgba(63, 104, 196, 0.28)',
    previewColor: '#3f68c4',
    sidebarGradientStart: '#4771c9',
    sidebarGradientEnd: '#3152a0',
    sidebarType: 'dark',
    sidebarText: 'rgba(255, 255, 255, 0.75)',
    sidebarTextHover: '#fff',
    sidebarBackground: '',
    sidebarBorder: 'rgba(255, 255, 255, 0.04)'
  },
  紫罗兰: {
    id: '紫罗兰',
    name: '紫罗兰',
    primaryColor: '#6658c2',
    primaryLight: '#f1efff',
    primaryHover: 'rgba(102, 88, 194, 0.22)',
    primaryShadow: 'rgba(102, 88, 194, 0.28)',
    previewColor: '#6658c2',
    sidebarGradientStart: '#685cc7',
    sidebarGradientEnd: '#473b91',
    sidebarType: 'dark',
    sidebarText: 'rgba(255, 255, 255, 0.75)',
    sidebarTextHover: '#fff',
    sidebarBackground: '',
    sidebarBorder: 'rgba(255, 255, 255, 0.04)'
  },
  青蓝: {
    id: '青蓝',
    name: '青蓝',
    primaryColor: '#1c7a91',
    primaryLight: '#e9f7fa',
    primaryHover: 'rgba(28, 122, 145, 0.22)',
    primaryShadow: 'rgba(28, 122, 145, 0.28)',
    previewColor: '#1c7a91',
    sidebarGradientStart: '#237f95',
    sidebarGradientEnd: '#15596e',
    sidebarType: 'dark',
    sidebarText: 'rgba(255, 255, 255, 0.75)',
    sidebarTextHover: '#fff',
    sidebarBackground: '',
    sidebarBorder: 'rgba(255, 255, 255, 0.04)'
  }
}

/** 旧主题 id → 新主题 id（兼容 localStorage） */
export const THEME_ID_ALIASES: Record<string, string> = {
  default: '默认蓝',
  antdesign: '默认蓝',
  柔和蓝: '默认蓝',
  天蓝: '青蓝',
  深宝蓝: '默认蓝',
  温暖白: '默认白',
  浅灰: '浅灰'
}

/** 有序列表，供下拉渲染 */
export const themeList: ThemeConfig[] = Object.values(themes)

export default themes
