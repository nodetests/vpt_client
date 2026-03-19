import { defineStore } from 'pinia'
import { ref } from 'vue'
import { getMenuList } from '@/api/system/menu'
import router from '@/router'
import Layout from '@/layout/index.vue'

// 所有页面组件映射（key 对应后端返回的 component 字段）
const viewModules = import.meta.glob('@/views/**/*.vue')

// 根据后端返回的 component 路径字符串，找到对应的组件
const loadComponent = (componentPath) => {
  // 兼容多种格式：'home/index' 或 '/home/index' 或 'views/home/index.vue'
  let path = componentPath
  path = path.replace(/^\//, '').replace(/^views\//, '').replace(/\.vue$/, '')
  
  const key = `/src/views/${path}.vue`
  
  if (viewModules[key]) {
    return viewModules[key]
  }
  
  console.warn(`组件未找到: ${componentPath} -> ${key}`)
  return null
}

const isMenuidZero = (menuid) => menuid === 0 || menuid === '0'

// 将后端菜单数据转换为 vue-router 路由格式
const generateRoutes = (menus) => {
  const routes = []

  menus.forEach(menu => {
    const routeName =
      menu.name ||
      (menu.path && menu.path !== '/' ? menu.path.replace(/^\//, '').replace(/\//g, '-') : undefined)
    const baseMeta = menu.meta || { title: menu.title }
    const route = {
      path: menu.path,
      name: routeName,
      meta: baseMeta,
      redirect: menu.redirect || undefined
    }

    const hasChildren = menu.children && menu.children.length > 0

    // 1. 有子菜单：Layout + 子路由
    if (hasChildren) {
      route.component = Layout
      route.children = menu.children.map((child) => ({
        path: child.path,
        name: child.name || undefined,
        meta: child.meta || { title: child.title },
        component: loadComponent(child.path)
      }))
      routes.push(route)
      return
    }

    // 2. menuid 为 0 且无子菜单：单页，组件为 @/views/${path}/index.vue（无子路由，仅 Layout 包一层默认页）
    if (isMenuidZero(menu.menuid) && menu.path && menu.path !== '/') {
      const pathKey = menu.path.replace(/^\//, '').replace(/\/$/, '')
      const indexPath = `${pathKey}/index`
      const comp = loadComponent(indexPath)
      if (comp) {
        route.component = Layout
        route.children = [
          {
            path: '',
            meta: baseMeta,
            component: comp
          }
        ]
        routes.push(route)
      }
      return
    }

    // 3. 其它：按 path 直接加载组件
    if (menu.path) {
      route.component = loadComponent(menu.path)
      routes.push(route)
    }
  })

  return routes
}

export const useRouterStore = defineStore('router', () => {
  const menuList = ref(JSON.parse(localStorage.getItem('menuList') || '[]'))
  const dynamicRoutes = ref([])
  const menuLoaded = ref(false)

  // 获取菜单并生成动态路由
  const fetchMenuList = async () => {
    try {
      const res = await getMenuList()
      if (res.code === 200) {
        menuList.value = res.data
        localStorage.setItem('menuList', JSON.stringify(res.data))
        
        addDynamicRoutes(res.data)
        return res.data
      }
    } catch (error) {
      console.error('获取菜单失败', error)
      return []
    }
  }

  // 将菜单数据转换并注册到 router
  const addDynamicRoutes = (menus) => {
    const routes = generateRoutes(menus)
    dynamicRoutes.value = routes
    
    routes.forEach(route => {
      if (!router.hasRoute(route.name)) {
        router.addRoute(route)
      }
    })
    
    menuLoaded.value = true
  }

  // 从 localStorage 恢复路由（刷新页面时调用）
  const restoreRoutes = () => {
    const cached = localStorage.getItem('menuList')
    if (cached) {
      const menus = JSON.parse(cached)
      menuList.value = menus
      addDynamicRoutes(menus)
    }
  }

  // 清除菜单和路由
  const clearMenu = () => {
    // 移除动态路由
    dynamicRoutes.value.forEach(route => {
      if (route.name && router.hasRoute(route.name)) {
        router.removeRoute(route.name)
      }
    })
    
    menuList.value = []
    dynamicRoutes.value = []
    menuLoaded.value = false
    localStorage.removeItem('menuList')
  }

  return {
    menuList,
    dynamicRoutes,
    menuLoaded,
    fetchMenuList,
    addDynamicRoutes,
    restoreRoutes,
    clearMenu
  }
})
