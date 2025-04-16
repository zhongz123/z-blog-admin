import { Router } from 'vue-router'
import { useUserInfoStore } from '../stores/userInfo'

export const setPermissions = async (router: Router) => {
  router.beforeEach((to, from, next) => {
    const { token } = useUserInfoStore()
    const hasToken = token
    console.log('hasToken', token)

    if (!hasToken) {
      if (to.path === '/login') {
        next()
      } else {
        next('/login')
      }
    } else {
      if (to.path === '/login') {
        next('/')
      } else {
        next()
      }
    }
  })
}
