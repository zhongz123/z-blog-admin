import { defineStore } from 'pinia'

export const useSettingsStore = defineStore('settings', {
  state: (): UseSettingsStoreType => ({
    // 系统标题
    systemTitle: 'ZC-Admin',
    // 系统主题
    systemTheme: 'light',
    // 菜单是否折叠
    menuCollapse: false
  })
})

