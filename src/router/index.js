import { createRouter, createWebHistory } from 'vue-router'

// 静态路由（不需要权限）
const constantRoutes = [
  {
    path: '/login',
    name: 'Login',
    component: () => import('@/views/login/index.vue'),
    meta: { title: '登录' }
  },
  {
    path: '/',
    redirect: '/home/index'
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes: constantRoutes
})

// 重置路由（退出登录时调用）
export function resetRouter() {
  const newRouter = createRouter({
    history: createWebHistory(),
    routes: constantRoutes
  })
  router.matcher = newRouter.matcher
}

export default router
