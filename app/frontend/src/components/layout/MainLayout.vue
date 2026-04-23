<script setup lang="ts">
import { useRouter, useRoute } from 'vue-router'

const router = useRouter()
const route = useRoute()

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
</script>

<template>
  <div class="flex h-screen overflow-hidden">
    <!-- SideNavBar -->
    <aside class="w-60 border-r border-[#2d2d34] bg-[#111114] flex flex-col py-6 z-50">
      <div class="px-6 mb-8">
        <div class="text-orange-500 font-bold uppercase tracking-widest text-xs mb-1">存储管理</div>
        <div class="text-zinc-500 text-[10px] uppercase tracking-tighter font-medium">Local Instance</div>
      </div>

      <nav class="flex-1 space-y-1">
        <button
          v-for="item in navItems"
          :key="item.path"
          @click="navigate(item.path)"
          class="w-full flex items-center px-4 py-3 border-l-2 border-transparent transition-colors text-[13px] font-medium group sidebar-nav-text"
          :class="isActive(item.path) ? 'bg-[#1a1a1e] text-orange-500 border-orange-500' : 'text-zinc-500 hover:text-zinc-200 hover:bg-[#1a1a1e]'"
        >
          <span class="material-symbols-outlined mr-3">{{ item.icon }}</span>
          <span class="whitespace-nowrap tracking-normal">{{ item.name }}</span>
        </button>
      </nav>

      <div class="mt-auto px-4">
        <button
          @click="navigate('/settings')"
          class="w-full flex items-center px-4 py-3 border-l-2 border-transparent transition-colors text-[13px] font-medium sidebar-nav-text"
          :class="isActive('/settings') ? 'bg-[#1a1a1e] text-orange-500 border-orange-500' : 'text-zinc-500 hover:text-zinc-200 hover:bg-[#1a1a1e]'"
        >
          <span class="material-symbols-outlined mr-3">settings</span>
          <span class="whitespace-nowrap">设置</span>
        </button>
      </div>
    </aside>

    <!-- Main Content Area -->
    <div class="flex-1 flex flex-col relative overflow-hidden bg-background">
      <!-- TopAppBar -->
      <header class="flex justify-between items-center px-6 h-14 w-full border-b border-[#2d2d34] bg-[#0a0a0c]">
        <div class="flex items-center gap-4">
          <span class="text-lg font-black text-orange-500 tracking-tighter font-sans">OS Manager</span>
          <div class="h-4 w-[1px] bg-[#2d2d34]"></div>
          <div class="flex items-center text-zinc-400 text-sm">
            <span class="material-symbols-outlined text-[18px] mr-2">database</span>
            <span class="font-medium">production-assets-01</span>
          </div>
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
