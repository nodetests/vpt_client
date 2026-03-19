<script setup>
import { ref, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useRouterStore } from '@/stores/router'
import {
  House,
  TrendCharts,
  Wallet,
  User,
  Setting,
  DArrowRight,
  DArrowLeft,
  Menu,
  Document,
  DataLine,
  List
} from '@element-plus/icons-vue'

const route = useRoute()
const router = useRouter()
const routerStore = useRouterStore()

const isCollapse = ref(false)

const activeMenu = computed(() => route.path)

// 从 store 获取菜单列表
const menuList = computed(() => routerStore.menuList)

// 图标名称映射表
const iconMap = {
  House,
  TrendCharts,
  Wallet,
  User,
  Setting,
  Menu,
  Document,
  DataLine,
  List
}

// 根据图标名称获取图标组件
const getIcon = (iconName) => {
  return iconMap[iconName] || Document
}

// 节流控制：动画期间不响应新的点击
let isAnimating = false
const ANIMATION_DURATION = 300 // 动画时长(ms)

const handleSelect = (path) => {
  if (route.path === path || isAnimating) return
  
  isAnimating = true
  router.push(path)
  
  setTimeout(() => {
    isAnimating = false
  }, ANIMATION_DURATION)
}

const toggleCollapse = () => {
  isCollapse.value = !isCollapse.value
}
</script>

<template>
  <div class="sidebar" :class="{ 'is-collapse': isCollapse }">
    <div class="sidebar-logo">
      <img src="@/assets/vue.svg" alt="logo" class="logo-img" />
      <span v-show="!isCollapse" class="logo-title">广告管理系统</span>
    </div>
    <el-scrollbar>
      <el-menu
        :default-active="activeMenu"
        :collapse="isCollapse"
        :collapse-transition="false"
        :unique-opened="true"
        background-color="#304156"
        text-color="#bfcbd9"
        active-text-color="#409eff"
        @select="handleSelect"
      >
        <template v-for="menu in menuList" :key="menu.id || menu.path">
          <!-- 无子菜单：一级直达，用 menu-item 点击即跳转，无下拉 -->
          <el-menu-item
            v-if="!menu.children || menu.children.length === 0"
            :index="menu.path"
          >
            <el-icon><component :is="getIcon(menu.icon)" /></el-icon>
            <span>{{ menu.title }}</span>
          </el-menu-item>
          <!-- 有子菜单：下拉 -->
          <el-sub-menu v-else :index="menu.path">
            <template #title>
              <el-icon><component :is="getIcon(menu.icon)" /></el-icon>
              <span>{{ menu.title }}</span>
            </template>
            <el-menu-item
              v-for="child in menu.children"
              :key="child.id || child.path"
              :index="child.path"
            >
              {{ child.title }}
            </el-menu-item>
          </el-sub-menu>
        </template>
      </el-menu>
    </el-scrollbar>
    <div class="sidebar-toggle" @click="toggleCollapse">
      <el-icon :size="20">
        <DArrowRight v-if="isCollapse" />
        <DArrowLeft v-else />
      </el-icon>
    </div>
  </div>
</template>

<style scoped>
.sidebar {
  width: 220px;
  height: 100vh;
  background-color: #304156;
  display: flex;
  flex-direction: column;
  transition: width 0.3s;
}

.sidebar.is-collapse {
  width: 64px;
}

.sidebar-logo {
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 15px;
  background-color: #263445;
}

.logo-img {
  width: 32px;
  height: 32px;
}

.logo-title {
  color: #fff;
  font-size: 16px;
  font-weight: bold;
  margin-left: 10px;
  white-space: nowrap;
}

.sidebar .el-scrollbar {
  flex: 1;
}

.sidebar .el-menu {
  border-right: none;
}

.sidebar-toggle {
  height: 50px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  color: #bfcbd9;
  border-top: 1px solid #3d4a5a;
}

.sidebar-toggle:hover {
  background-color: #263445;
}

/* 优化动画性能 - 柔和动画 */


/* 3. 标题hover效果 */
:deep(.el-sub-menu__title) {
  transition: background-color 0.2s ease !important;
}

/* 4. 菜单项hover效果 */
:deep(.el-menu-item) {
  transition: background-color 0.2s ease !important;
}

/* 5. 开启 GPU 加速 */
:deep(.el-sub-menu),
:deep(.el-menu-item) {
  will-change: auto;
  transform: translateZ(0);
}
</style>
