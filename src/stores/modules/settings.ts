import { defineStore } from 'pinia'

export const useSettingsStore = defineStore('settings', {
  state: (): UseSettingsStoreType => ({
    // 系统标题
    systemTitle: 'Z-Blog-Admin',
    // 系统主题 light or dark
    systemTheme: 'light',
    // 系统布局
    systemLayout: 'verticalLayout',
    // 菜单是否折叠
    menuCollapse: false,
    // 设置栏是否弹出
    settingDrawer: false,
    // 系统主题颜色
    systemThemeColor: '#1e90ff'
  }),
  actions: {},
  persist: {
    key: 'zc_settings',
    storage: localStorage
  }
})
