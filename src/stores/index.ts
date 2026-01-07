/**
 * @description 导入所有 vuex 模块，自动加入namespaced:true，用于解决vuex命名冲突，请勿修改。
 */
import { createPinia } from 'pinia'
import { createPersistedState } from 'pinia-plugin-persistedstate'
import type { App } from 'vue'

const pinia = createPinia()
// pinia持久化存储
pinia.use(
  createPersistedState({
    storage: localStorage
  })
)
export function setupStore(app: App<Element>) {
  app.use(pinia)
}

export default pinia
