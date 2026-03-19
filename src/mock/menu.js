// 模拟后端返回的菜单数据
export const mockMenuData = [
  {
    path: '/',
    redirect: '/home'
  },
  {
    path: '/login',
    name: 'Login',
    component: () => import('@/views/login/index.vue'),
    meta: { title: '登录' }
  },
  {
    path: '/home',
    component: Layout,
    meta: { title: '首页' },
    children: [
      {
        path: '/home/index',
        name: 'HomeIndex',
        component: () => import('@/views/home/index.vue'),
        meta: { title: '工作台' }
      },
      {
        path: '/home/overview',
        name: 'HomeOverview',
        component: () => import('@/views/home/overview.vue'),
        meta: { title: '数据总览' }
      }
    ]
  },
  {
    path: '/market',
    component: Layout,
    meta: { title: '市场分析' },
    children: [
      {
        path: '/market/index',
        name: 'MarketIndex',
        component: () => import('@/views/market/index.vue'),
        meta: { title: '分析概览' }
      },
      {
        path: '/market/trend',
        name: 'MarketTrend',
        component: () => import('@/views/market/trend.vue'),
        meta: { title: '市场趋势' }
      },
      {
        path: '/market/report',
        name: 'MarketReport',
        component: () => import('@/views/market/report.vue'),
        meta: { title: '分析报告' }
      }
    ]
  },
  {
    path: '/account',
    component: Layout,
    meta: { title: '账户管理' },
    children: [
      {
        path: '/account/index',
        name: 'AccountIndex',
        component: () => import('@/views/account/index.vue'),
        meta: { title: '账户概览' }
      },
      {
        path: '/account/add',
        name: 'AccountAdd',
        component: () => import('@/views/account/add.vue'),
        meta: { title: '添加账户' }
      },
      {
        path: '/account/list',
        name: 'AccountList',
        component: () => import('@/views/account/list.vue'),
        meta: { title: '账户列表' }
      }
    ]
  },
  {
    path: '/user',
    component: Layout,
    meta: { title: '用户管理' },
    children: [
      {
        path: '/user/index',
        name: 'UserIndex',
        component: () => import('@/views/user/index.vue'),
        meta: { title: '用户概览' }
      },
      {
        path: '/user/list',
        name: 'UserList',
        component: () => import('@/views/user/list.vue'),
        meta: { title: '用户列表' }
      },
      {
        path: '/user/role',
        name: 'UserRole',
        component: () => import('@/views/user/role.vue'),
        meta: { title: '角色管理' }
      }
    ]
  },
  {
    path: '/system',
    component: Layout,
    meta: { title: '系统设置' },
    children: [
      {
        path: '/system/index',
        name: 'SystemIndex',
        component: () => import('@/views/system/index.vue'),
        meta: { title: '系统概览' }
      },
      {
        path: '/system/basic',
        name: 'SystemBasic',
        component: () => import('@/views/system/basic.vue'),
        meta: { title: '基本设置' }
      },
      {
        path: '/system/menu',
        name: 'SystemMenu',
        component: () => import('@/views/system/menu.vue'),
        meta: { title: '菜单管理' }
      },
      {
        path: '/system/log',
        name: 'SystemLog',
        component: () => import('@/views/system/log.vue'),
        meta: { title: '系统日志' }
      }
    ]
  }
]

// 模拟获取菜单接口
export const getMenuList = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        code: 200,
        data: mockMenuData,
        message: 'success'
      })
    }, 300)
  })
}
