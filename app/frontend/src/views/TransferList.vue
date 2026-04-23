<script setup lang="ts">
const transfers = [
  { name: 'llama3-8b-instruct.gguf', size: '4.7 GB', direction: '下载中', directionClass: 'bg-blue-500/10 text-blue-400', progress: 65, progressClass: 'bg-primary-container', speed: '12.4 MB/s', icon: 'description' },
  { name: 'dataset_training_v2.tar.gz', size: '12.1 GB', direction: '上传中', directionClass: 'bg-primary/10 text-primary', progress: 22, progressClass: 'bg-primary-container', speed: '4.2 MB/s', icon: 'folder_zip' },
  { name: 'demo_video_rendering.mp4', size: '850 MB', direction: '连接超时', directionClass: 'bg-error/10 text-error', progress: 88, progressClass: 'bg-error', speed: '0 KB/s', icon: 'movie', error: true },
]
</script>

<template>
  <div class="flex-1 overflow-y-auto bg-background transition-colors duration-200">
    <div class="p-lg space-y-lg">
      <!-- Stats Cards -->
      <div class="grid grid-cols-4 gap-gutter">
        <div v-for="s in [ {t:'正在上传', v:'08', i:'upload', c:'text-primary'}, {t:'正在下载', v:'12', i:'download', c:'text-blue-400'}, {t:'已完成', v:'1,248', i:'check_circle', c:'text-emerald-500'}, {t:'失败', v:'03', i:'error', c:'text-error'} ]" :key="s.t" 
             class="bg-card border border-border p-md flex flex-col justify-between group hover:border-zinc-500 transition-colors">
          <span class="text-[11px] font-bold uppercase tracking-widest text-zinc-500 font-label-caps">{{ s.t }}</span>
          <div class="flex items-end justify-between mt-2">
            <span class="text-3xl font-bold text-on-surface" :class="s.c">{{ s.v }}</span>
            <span class="material-symbols-outlined text-zinc-500 group-hover:text-on-surface transition-colors">{{ s.i }}</span>
          </div>
        </div>
      </div>

      <!-- Active Table -->
      <section class="bg-card border border-border">
        <div class="px-md py-sm border-b border-border flex justify-between items-center bg-surface">
          <h2 class="text-[11px] font-bold uppercase tracking-widest text-zinc-500 font-label-caps">正在运行的传输</h2>
        </div>
        <div class="overflow-x-auto">
          <table class="w-full text-left border-collapse">
            <thead>
              <tr class="text-[11px] font-bold text-zinc-500 border-b border-border uppercase tracking-widest bg-background/50">
                <th class="px-md py-3 font-medium">名称</th>
                <th class="px-md py-3 font-medium w-32">进度</th>
                <th class="px-md py-3 font-medium w-40 text-right">操作</th>
              </tr>
            </thead>
            <tbody class="text-sm font-code divide-y divide-border">
              <tr v-for="t in transfers" :key="t.name" class="hover:bg-background transition-colors">
                <td class="px-md py-4">
                  <div class="flex items-center">
                    <span class="material-symbols-outlined text-sm mr-3 text-zinc-500">{{ t.icon }}</span>
                    <div>
                      <div class="text-on-surface font-medium">{{ t.name }}</div>
                      <div class="text-[10px] text-zinc-500 opacity-70">{{ t.size }} • <span :class="t.directionClass" class="px-1 rounded-sm">{{t.direction}}</span></div>
                    </div>
                  </div>
                </td>
                <td class="px-md py-4">
                  <div class="flex items-center space-x-3" :class="t.error ? 'opacity-50' : ''">
                    <div class="flex-1 h-1 bg-container relative rounded-full overflow-hidden">
                      <div class="absolute inset-y-0 left-0" :class="t.progressClass" :style="{ width: t.progress + '%' }"></div>
                    </div>
                    <span class="text-[11px] font-bold w-8 text-right text-on-surface">{{ t.progress }}%</span>
                  </div>
                </td>
                <td class="px-md py-4 text-right space-x-2">
                  <button class="material-symbols-outlined text-zinc-500 hover:text-primary text-base">{{ t.error ? 'refresh' : 'pause' }}</button>
                  <button class="material-symbols-outlined text-zinc-500 hover:text-error text-base">close</button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </div>
  </div>
</template>
