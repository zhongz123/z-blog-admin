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
  },
  {
    path: '/menus',
    name: 'Menus',
    meta: {
      title: '菜单'
    },
    children: [
      {
        path: '/menus1',
        name: 'Menus1',
        meta: {
          title: '子菜单1'
        },
        component: import('@/views/menus/menu1/index.vue')
      },
      {
        path: '/menus2',
        name: 'Menus2',
        meta: {
          title: '子菜单2'
        },
        component: import('@/views/menus/menu2/index.vue')
      }
    ]
  }
]

const routes = [...baseRoutes, ...menusRoutes]
const router = createRouter({
  history: createWebHashHistory(),
  routes
})

export { menusRoutes }

export default router
