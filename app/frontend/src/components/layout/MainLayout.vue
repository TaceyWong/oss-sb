<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'

const router = useRouter()
const route = useRoute()

const isCollapsed = ref(false)
const isDark = ref(true)

const navItems = [
  { name: '仪表盘', path: '/', icon: 'dashboard' },
  { name: '存储桶', path: '/buckets', icon: 'database' },
  { name: '浏览器', path: '/browser', icon: 'folder_open' },
  { name: '传输列表', path: '/transfers', icon: 'swap_vert' },
]

const toggleSidebar = () => {
  isCollapsed.value = !isCollapsed.value
}

const toggleTheme = () => {
  isDark.value = !isDark.value
  updateTheme()
}

const updateTheme = () => {
  if (isDark.value) {
    document.documentElement.classList.add('dark')
  } else {
    document.documentElement.classList.remove('dark')
  }
}

const navigate = (path: string) => {
  router.push(path)
}

const isActive = (path: string) => route.path === path

onMounted(() => {
  updateTheme()
})
</script>

<template>
  <div class="flex h-screen overflow-hidden transition-colors duration-200">
    <!-- SideNavBar -->
    <aside
      class="border-r border-border-subtle bg-nav-bg flex flex-col py-6 z-50 transition-all duration-300 relative"
      :class="isCollapsed ? 'w-[var(--spacing-sidebar-collapsed)]' : 'w-[var(--spacing-sidebar-expanded)]'"
    >
      <!-- Toggle Button -->
      <button 
        @click="toggleSidebar"
        class="absolute -right-3 top-20 bg-primary-container text-white w-6 h-6 rounded-full flex items-center justify-center shadow-lg hover:scale-110 active:scale-95 transition-all z-10 border border-border-subtle"
      >
        <span class="material-symbols-outlined text-[14px]">{{ isCollapsed ? 'chevron_right' : 'chevron_left' }}</span>
      </button>

      <div class="px-4 mb-8 overflow-hidden whitespace-nowrap">
        <div class="text-primary font-bold uppercase tracking-widest text-[11px] font-label-caps transition-opacity duration-200" :class="isCollapsed ? 'opacity-0' : 'opacity-100'">存储管理</div>
        <div class="text-zinc-500 text-[10px] mt-1 transition-opacity duration-200" :class="isCollapsed ? 'opacity-0' : 'opacity-100'">Local Instance</div>
      </div>

      <nav class="flex-1 space-y-1 overflow-x-hidden">
        <button
          v-for="item in navItems"
          :key="item.path"
          @click="navigate(item.path)"
          class="w-full flex items-center px-4 py-3 transition-all font-sans text-[13px] font-medium group"
          :class="isActive(item.path) ? 'bg-surface-container text-primary border-l-2 border-primary' : 'text-zinc-500 hover:text-primary hover:bg-surface-container/50'"
          :title="isCollapsed ? item.name : ''"
        >
          <span class="material-symbols-outlined" :class="isCollapsed ? 'mx-auto' : 'mr-3'">{{ item.icon }}</span>
          <span v-if="!isCollapsed" class="whitespace-nowrap">{{ item.name }}</span>
        </button>
      </nav>

      <div class="mt-auto px-4 space-y-2 overflow-x-hidden">
        <!-- Theme Toggle -->
        <button
          @click="toggleTheme"
          class="w-full flex items-center px-4 py-3 text-zinc-500 hover:text-primary transition-all font-sans text-[13px] font-medium group"
          :title="isCollapsed ? (isDark ? '切换亮色模式' : '切换暗色模式') : ''"
        >
          <span class="material-symbols-outlined" :class="isCollapsed ? 'mx-auto' : 'mr-3'">{{ isDark ? 'light_mode' : 'dark_mode' }}</span>
          <span v-if="!isCollapsed" class="whitespace-nowrap">{{ isDark ? '亮色模式' : '暗色模式' }}</span>
        </button>

        <button
          @click="navigate('/settings')"
          class="w-full flex items-center px-4 py-3 transition-all font-sans text-[13px] font-medium"
          :class="isActive('/settings') ? 'bg-surface-container text-primary border-l-2 border-primary' : 'text-zinc-500 hover:text-primary hover:bg-surface-container/50'"
          :title="isCollapsed ? '设置' : ''"
        >
          <span class="material-symbols-outlined" :class="isCollapsed ? 'mx-auto' : 'mr-3'">settings</span>
          <span v-if="!isCollapsed" class="whitespace-nowrap">设置</span>
        </button>
      </div>
    </aside>

    <!-- Main Content Area -->
    <div class="flex-1 flex flex-col relative overflow-hidden bg-background transition-colors duration-200">
      <!-- TopAppBar -->
      <header class="flex justify-between items-center px-6 h-14 w-full border-b border-border-subtle bg-header-bg transition-colors duration-200">
        <div class="flex items-center gap-4">
          <span class="text-lg font-black text-primary tracking-tighter font-sans">OS Manager</span>
          <div class="h-4 w-[1px] bg-border-subtle"></div>
          <div class="flex items-center text-zinc-400 text-sm">
            <span class="material-symbols-outlined text-[18px] mr-2">database</span>
            <span class="font-medium">production-assets-01</span>
          </div>
        </div>
        <div class="flex items-center gap-4">
          <div class="relative">
            <span class="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500 text-[18px]">search</span>
            <input
              class="bg-background border border-border-subtle rounded px-9 py-1.5 text-sm w-64 focus:outline-none focus:border-primary font-code transition-all placeholder:text-zinc-500"
              placeholder="搜索资源..."
              type="text"
            />
          </div>
          <button class="material-symbols-outlined text-zinc-400 hover:text-primary transition-colors">account_circle</button>
        </div>
      </header>

      <!-- Main Workspace -->
      <main class="flex-1 flex overflow-hidden">
        <slot></slot>
      </main>
    </div>
  </div>
</template>

<style scoped>
span {
  transition: opacity 0.2s ease-in-out;
}
</style>
