import { createRouter, createWebHashHistory, RouteRecordRaw } from 'vue-router'

const baseRoutes: Array<RouteRecordRaw> = [
  {
    path: '/login',
    name: 'Login',
    component: import('@/views/login/index.vue')
  }
]

const menusRoutes: Array<RouteRecordRaw> = [
  {
    path: '/',
    name: 'Home',
    meta: {
      title: '主页'
    },
    component: import('@/views/home/index.vue')
  }
]

const routes = [...baseRoutes, ...menusRoutes]
const router = createRouter({
  history: createWebHashHistory(),
  routes
})

export { menusRoutes }

export default router
