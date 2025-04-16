import { Router } from 'vue-router'
import { useUserInfoStore } from '../stores/userInfo'

export const setPermissions = async (router: Router) => {
  router.beforeEach((to, from, next) => {
    const { token, getUserInfo } = useUserInfoStore()
    const hasToken = token

    if (!hasToken) {
      if (to.path === '/login') {
        next()
      } else {
        next('/login')
      }
    } else {
      getUserInfo()
      if (to.path === '/login') {
        next('/')
      } else {
        next()
      }
    }
  })
}
