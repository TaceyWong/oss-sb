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
             class="bg-[#111114] border border-[#2d2d34] p-md flex flex-col justify-between group hover:border-zinc-500 transition-colors">
          <span class="text-[11px] font-bold uppercase tracking-widest text-zinc-500 font-label-caps">{{ s.t }}</span>
          <div class="flex items-end justify-between mt-2">
            <span class="text-3xl font-bold text-on-surface" :class="s.c">{{ s.v }}</span>
            <span class="material-symbols-outlined text-zinc-500 group-hover:text-on-surface transition-colors">{{ s.i }}</span>
          </div>
        </div>
      </div>

      <!-- Active Table -->
      <section class="bg-[#111114] border border-[#2d2d34]">
        <div class="px-md py-sm border-b border-[#2d2d34] flex justify-between items-center bg-[#131317]">
          <h2 class="text-[11px] font-bold uppercase tracking-widest text-zinc-500 font-label-caps">正在运行的传输</h2>
          <div class="flex gap-2">
            <button class="text-[10px] font-bold border border-[#2d2d34] px-2 py-0.5 hover:bg-[#1a1a1e] transition-colors uppercase">全部暂停</button>
            <button class="text-[10px] font-bold border border-orange-500/20 text-orange-500 px-2 py-0.5 hover:bg-orange-500/10 transition-colors uppercase">全部恢复</button>
          </div>
        </div>
        <div class="overflow-x-auto">
          <table class="w-full text-left border-collapse">
            <thead>
              <tr class="text-[11px] font-bold text-zinc-500 border-b border-[#2d2d34] uppercase tracking-widest bg-background/50">
                <th class="px-md py-3 font-medium">名称</th>
                <th class="px-md py-3 font-medium w-32">方向</th>
                <th class="px-md py-3 font-medium">进度</th>
                <th class="px-md py-3 font-medium w-40">速度</th>
                <th class="px-md py-3 font-medium w-40 text-right">操作</th>
              </tr>
            </thead>
            <tbody class="text-sm font-code divide-y divide-[#2d2d34]">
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
                  <span :class="t.directionClass" class="text-[10px] px-1.5 py-0.5 font-bold">{{ t.direction }}</span>
                </td>
                <td class="px-md py-4">
                  <div class="flex items-center space-x-3" :class="t.error ? 'opacity-50' : ''">
                    <div class="flex-1 h-1 bg-[#1a1a1e] relative rounded-full overflow-hidden">
                      <div class="absolute inset-y-0 left-0" :class="t.progressClass" :style="{ width: t.progress + '%' }"></div>
                    </div>
                    <span class="text-[11px] font-bold w-8 text-right text-on-surface">{{ t.progress }}%</span>
                  </div>
                </td>
                <td class="px-md py-4 text-zinc-400">{{ t.speed }}</td>
                <td class="px-md py-4 text-right space-x-2">
                  <button class="material-symbols-outlined text-zinc-500 hover:text-primary text-base">{{ t.error ? 'refresh' : 'pause' }}</button>
                  <button class="material-symbols-outlined text-zinc-500 hover:text-error text-base">close</button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <div class="grid grid-cols-5 gap-lg">
        <div class="col-span-3 bg-[#111114] border border-[#2d2d34] flex flex-col">
          <div class="px-md py-sm border-b border-[#2d2d34]">
            <h2 class="text-label-caps font-label-caps text-zinc-400">传输历史记录</h2>
          </div>
          <div class="p-md space-y-3 max-h-64 overflow-y-auto">
            <div class="flex items-center justify-between group">
              <div class="flex items-center">
                <span class="material-symbols-outlined text-emerald-500 text-sm mr-3">check_circle</span>
                <div class="text-xs">
                  <div class="text-zinc-300">config_v12_stable.json</div>
                  <div class="text-[10px] text-zinc-600">完成于 2分钟前 • 14.2 KB</div>
                </div>
              </div>
              <span class="material-symbols-outlined text-zinc-600 opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer text-sm">open_in_new</span>
            </div>
            <div class="flex items-center justify-between group">
              <div class="flex items-center">
                <span class="material-symbols-outlined text-emerald-500 text-sm mr-3">check_circle</span>
                <div class="text-xs">
                  <div class="text-zinc-300">weights_final_2023.bin</div>
                  <div class="text-[10px] text-zinc-600">完成于 15分钟前 • 2.4 GB</div>
                </div>
              </div>
              <span class="material-symbols-outlined text-zinc-600 opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer text-sm">open_in_new</span>
            </div>
            <div class="flex items-center justify-between group">
              <div class="flex items-center">
                <span class="material-symbols-outlined text-red-500 text-sm mr-3">cancel</span>
                <div class="text-xs">
                  <div class="text-zinc-300">backup_full_system.zip</div>
                  <div class="text-[10px] text-zinc-600">已由用户取消 • 5.1 GB</div>
                </div>
              </div>
              <span class="material-symbols-outlined text-zinc-600 opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer text-sm">refresh</span>
            </div>
          </div>
        </div>
        <div class="col-span-2 bg-[#050506] border border-[#2d2d34] flex flex-col font-code">
          <div class="px-md py-sm border-b border-[#2d2d34] flex justify-between items-center bg-[#111114]">
            <h2 class="text-label-caps font-label-caps text-zinc-400">系统日志流</h2>
            <span class="flex h-1.5 w-1.5 rounded-full bg-emerald-500"></span>
          </div>
          <div class="p-md text-[11px] space-y-1 text-zinc-500 leading-relaxed overflow-y-auto h-64">
            <div><span class="text-zinc-700">[14:22:01]</span> <span class="text-emerald-900">INFO</span> Established connection to node-west-4</div>
            <div><span class="text-zinc-700">[14:22:05]</span> <span class="text-zinc-600">DEBU</span> Checksum verified for llama3-8b</div>
            <div><span class="text-zinc-700">[14:23:12]</span> <span class="text-zinc-600">DEBU</span> Writing block 4410...</div>
            <div><span class="text-zinc-700">[14:24:00]</span> <span class="text-orange-900">WARN</span> Throttling applied to upload channel</div>
            <div><span class="text-zinc-700">[14:24:45]</span> <span class="text-emerald-900">INFO</span> Successfully pushed metadata for config_v12</div>
            <div><span class="text-zinc-700">[14:25:10]</span> <span class="text-zinc-600">DEBU</span> heartbeat pulse: OK</div>
            <div class="animate-pulse border-l border-zinc-700 pl-2">_</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
