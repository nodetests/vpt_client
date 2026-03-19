import router from './index'
import { useUserStore } from '@/stores/user'
import { useRouterStore } from '@/stores/router'
import NProgress from 'nprogress'
import 'nprogress/nprogress.css'

NProgress.configure({ showSpinner: false })

const whiteList = ['/login']

router.beforeEach(async (to, from, next) => {
  NProgress.start()

  const userStore = useUserStore()
  const routerStore = useRouterStore()
  const hasToken = userStore.token

  if (hasToken) {
    if (to.path === '/login') {
      next({ path: '/' })
      NProgress.done()
    } else {
      // 动态路由是否已加载
      if (routerStore.menuLoaded) {
        next()
      } else {
        // 刷新页面后，从 localStorage 恢复路由
        try {
          routerStore.restoreRoutes()
          // 路由刚添加，需要重新导航到目标页
          next({ ...to, replace: true })
        } catch (error) {
          console.error('恢复路由失败', error)
          userStore.logout()
          routerStore.clearMenu()
          next(`/login?redirect=${to.path}`)
          NProgress.done()
        }
      }
    }
  } else {
    if (whiteList.includes(to.path)) {
      next()
    } else {
      next(`/login?redirect=${to.path}`)
      NProgress.done()
    }
  }
})

router.afterEach(() => {
  NProgress.done()
})
