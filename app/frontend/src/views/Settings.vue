<script setup lang="ts">
import { ref, watch } from 'vue'

const fontSize = ref(14)
const updateFontSize = () => {
  document.documentElement.style.setProperty('--font-size-base', `${fontSize.value}px`)
}
watch(fontSize, updateFontSize)

const providers = [
  { name: 'Amazon S3 (Primary)', url: 'us-east-1.amazonaws.com', status: 'CONNECTED', statusClass: 'bg-primary/10 text-primary border-primary/20', icon: 'S3', iconBg: 'bg-zinc-800' },
  { name: 'Google Cloud Storage', url: 'storage.googleapis.com', status: 'IDLE', statusClass: 'bg-zinc-800 text-zinc-400 border-border-main', icon: 'GCP', iconBg: 'bg-blue-900' },
]
</script>

<template>
  <div class="flex-1 flex flex-col h-full overflow-hidden bg-deep transition-colors duration-200">
    <div class="flex-1 overflow-y-auto p-lg scrollbar-hide">
      <div class="mb-xl">
        <h1 class="text-3xl font-bold text-main mb-1">全局设置</h1>
        <p class="text-sm text-dim">管理存储端点、系统性能及本地服务实例。</p>
      </div>

      <div class="grid grid-cols-12 gap-lg">
        <div class="col-span-12 lg:col-span-8 space-y-lg">
          <!-- Providers -->
          <section class="bg-surface border border-main p-md">
            <div class="flex justify-between items-center mb-md">
              <h2 class="font-bold text-main flex items-center">
                <span class="material-symbols-outlined mr-2 text-primary">cloud</span> 存储提供商管理
              </h2>
            </div>
            <div class="space-y-sm">
              <div v-for="p in providers" :key="p.name" class="flex items-center justify-between p-sm border border-main bg-deep/50">
                <div class="flex items-center gap-3">
                  <div class="w-8 h-8 flex items-center justify-center text-white font-bold text-xs rounded" :class="p.iconBg">{{ p.icon }}</div>
                  <div>
                    <div class="text-sm font-medium text-main">{{ p.name }}</div>
                    <div class="text-[10px] text-dim font-code">{{ p.url }}</div>
                  </div>
                </div>
                <span class="text-[10px] px-1.5 py-0.5 border font-bold uppercase tracking-widest" :class="p.statusClass">{{ p.status }}</span>
              </div>
            </div>
          </section>

          <!-- Preferences -->
          <section class="bg-surface border border-main p-md">
            <h2 class="font-bold text-main mb-md flex items-center">
              <span class="material-symbols-outlined mr-2 text-primary">tune</span> 应用偏好
            </h2>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-lg">
              <div>
                <label class="block text-[10px] font-bold uppercase tracking-widest text-dim mb-2 font-label-caps">基准字体大小 ({{fontSize}}px)</label>
                <div class="flex items-center gap-3 bg-deep p-3 border border-main rounded">
                  <input type="range" v-model="fontSize" min="12" max="24" class="flex-1 accent-primary h-1 bg-active rounded-lg appearance-none cursor-pointer">
                </div>
              </div>
              <div>
                <label class="block text-[10px] font-bold uppercase tracking-widest text-dim mb-2 font-label-caps">并发任务限制</label>
                <input class="w-full bg-deep border border-main text-main text-sm py-2.5 px-3 focus:border-primary outline-none font-code" type="number" value="8"/>
              </div>
            </div>
          </section>
        </div>

        <div class="col-span-12 lg:col-span-4 space-y-lg">
          <section class="bg-surface border border-main p-md">
            <h2 class="font-bold text-main mb-md flex items-center text-xs tracking-widest uppercase font-label-caps">
              <span class="material-symbols-outlined mr-2 text-primary">terminal</span> 系统管理
            </h2>
            <div class="p-sm bg-deep border border-main mb-4">
              <div class="text-sm font-medium text-main mb-1">守护进程</div>
              <div class="text-[10px] text-dim font-code uppercase">Uptime: 4d 12h | PID: 84920</div>
              <div class="w-full bg-active h-1 mt-3 rounded-full overflow-hidden">
                <div class="bg-primary h-full w-3/4"></div>
              </div>
            </div>
            <button class="w-full py-2 bg-primary text-deep text-xs font-bold uppercase tracking-widest hover:opacity-90 active:scale-95 transition-all">重启服务</button>
          </section>
        </div>
      </div>
    </div>

    <!-- Footer -->
    <footer class="h-16 border-t border-main bg-surface px-lg flex items-center justify-between">
      <div class="text-[10px] text-dim font-code uppercase">Build: 1.4.2-STABLE</div>
      <div class="flex gap-md">
        <button class="px-6 py-2 border border-main text-main hover:bg-deep transition-colors text-[11px] font-bold uppercase">重置</button>
        <button class="px-6 py-2 bg-primary text-deep hover:bg-primary-dim transition-all text-[11px] font-bold uppercase">保存</button>
      </div>
    </footer>
  </div>
</template>

<style scoped>
input[type='range']::-webkit-slider-thumb {
  -webkit-appearance: none;
  width: 12px;
  height: 12px;
  background: #ff8c00;
  cursor: pointer;
  border-radius: 50%;
}
</style>
