import { defineStore } from 'pinia'

export const useSettingsStore = defineStore('settings', {
  state: (): UseSettingsStoreType => ({
    // 菜单是否折叠
    menuCollapse: false
  }),
  actions: {}
})

