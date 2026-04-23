<script setup lang="ts">
import { ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'

const router = useRouter()
const route = useRoute()
const isCollapsed = ref(false)

const navItems = [
  { name: '仪表盘', path: '/', icon: 'dashboard' },
  { name: '存储桶', path: '/buckets', icon: 'database' },
  { name: '浏览器', path: '/browser', icon: 'folder_open' },
  { name: '传输列表', path: '/transfers', icon: 'swap_vert' },
]

const navigate = (path: string) => {
  router.push(path)
}

const isActive = (path: string) => route.path === path
const toggleSidebar = () => {
  isCollapsed.value = !isCollapsed.value
}
</script>

<template>
  <div class="flex h-screen overflow-hidden">
    <!-- SideNavBar -->
    <aside
      class="border-r border-[#2d2d34] bg-[#111114] flex flex-col z-50 transition-all duration-200"
      :class="isCollapsed ? 'w-16' : 'w-52'"
    >
      <div class="h-14 px-4 border-b border-[#2d2d34] flex items-center">
        <div
          class="text-lg font-black text-orange-500 tracking-tighter font-sans whitespace-nowrap overflow-hidden transition-all duration-200 ease-out"
          :class="isCollapsed ? 'max-w-0 opacity-0 -translate-x-1' : 'max-w-[140px] opacity-100 translate-x-0'"
        >
          OSS-SB
        </div>
        <button
          @click="toggleSidebar"
          class="material-symbols-outlined text-zinc-500 hover:text-orange-500 transition-colors text-[18px] ml-auto"
          :title="isCollapsed ? '展开侧边栏' : '收起侧边栏'"
        >
          {{ isCollapsed ? 'chevron_right' : 'chevron_left' }}
        </button>
      </div>

      <nav class="flex-1 space-y-1 pt-4">
        <button
          v-for="item in navItems"
          :key="item.path"
          @click="navigate(item.path)"
          class="relative w-full flex items-center px-4 py-3 border-l-2 border-transparent transition-colors text-[13px] font-medium group sidebar-nav-text"
          :class="isActive(item.path) ? 'bg-[#1a1a1e] text-orange-500 border-orange-500' : 'text-zinc-500 hover:text-zinc-200 hover:bg-[#1a1a1e]'"
        >
          <span class="material-symbols-outlined" :class="isCollapsed ? 'mx-auto' : 'mr-3'">{{ item.icon }}</span>
          <span v-if="!isCollapsed" class="whitespace-nowrap tracking-normal">{{ item.name }}</span>
          <span
            v-if="isCollapsed"
            class="pointer-events-none absolute left-full top-1/2 ml-3 -translate-y-1/2 whitespace-nowrap rounded-md border border-[#2d2d34] bg-[#111114] px-2.5 py-1 text-xs font-medium text-zinc-200 opacity-0 shadow-lg transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0 translate-x-1"
          >
            {{ item.name }}
          </span>
        </button>
      </nav>

      <div class="mt-auto px-4">
        <button
          @click="navigate('/settings')"
          class="relative w-full flex items-center px-4 py-3 border-l-2 border-transparent transition-colors text-[13px] font-medium sidebar-nav-text group"
          :class="isActive('/settings') ? 'bg-[#1a1a1e] text-orange-500 border-orange-500' : 'text-zinc-500 hover:text-zinc-200 hover:bg-[#1a1a1e]'"
        >
          <span class="material-symbols-outlined" :class="isCollapsed ? 'mx-auto' : 'mr-3'">settings</span>
          <span v-if="!isCollapsed" class="whitespace-nowrap">设置</span>
          <span
            v-if="isCollapsed"
            class="pointer-events-none absolute left-full top-1/2 ml-3 -translate-y-1/2 whitespace-nowrap rounded-md border border-[#2d2d34] bg-[#111114] px-2.5 py-1 text-xs font-medium text-zinc-200 opacity-0 shadow-lg transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0 translate-x-1"
          >
            设置
          </span>
        </button>
      </div>
    </aside>

    <!-- Main Content Area -->
    <div class="flex-1 flex flex-col relative overflow-hidden bg-background">
      <!-- TopAppBar -->
      <header class="flex justify-between items-center px-6 h-14 w-full border-b border-[#2d2d34] bg-[#0a0a0c]">
        <div class="flex items-center text-zinc-400 text-sm">
          <span class="material-symbols-outlined text-[18px] mr-2">database</span>
          <span class="font-medium">production-assets-01</span>
        </div>
        <div class="flex items-center gap-4">
          <div class="relative">
            <span class="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500 text-[18px]">search</span>
            <input
              class="bg-[#0a0a0c] border border-[#2d2d34] rounded px-9 py-1.5 text-sm w-64 focus:outline-none focus:border-orange-500 font-code transition-all placeholder:text-zinc-500"
              placeholder="搜索资源..."
              type="text"
            />
          </div>
          <button class="material-symbols-outlined text-zinc-400 hover:text-orange-500 transition-colors">account_circle</button>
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
.sidebar-nav-text {
  font-family: "Inter", "Microsoft YaHei UI", "PingFang SC", sans-serif;
  -webkit-font-smoothing: antialiased;
  text-rendering: geometricPrecision;
}
</style>
