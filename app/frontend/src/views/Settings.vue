<script setup lang="ts">
const providers = [
  { name: 'Amazon S3 (Primary)', url: 'us-east-1.amazonaws.com', status: 'CONNECTED', statusClass: 'bg-primary/10 text-primary border-primary/20', icon: 'S3', iconBg: 'bg-zinc-800' },
  { name: 'Google Cloud Storage', url: 'storage.googleapis.com', status: 'IDLE', statusClass: 'bg-zinc-800 text-zinc-400 border-border-main', icon: 'GCP', iconBg: 'bg-blue-900' },
]
</script>

<template>
  <div class="flex-1 flex flex-col h-full overflow-hidden bg-[#0a0a0c]">
    <div class="flex-1 overflow-y-auto p-lg">
      <div class="mb-xl">
        <h1 class="font-h1 text-h1 text-on-surface mb-xs">全局设置</h1>
        <p class="text-body-sm text-zinc-500">管理存储端点、系统性能及本地服务实例。</p>
      </div>

      <div class="grid grid-cols-12 gap-lg">
        <div class="col-span-12 lg:col-span-8 space-y-lg">
          <section class="bg-[#111114] border border-[#2d2d34] p-md">
            <div class="flex justify-between items-center mb-md">
              <h2 class="font-h2 text-h2 text-on-surface flex items-center">
                <span class="material-symbols-outlined mr-2 text-orange-500">cloud</span> 存储提供商管理
              </h2>
              <button class="px-sm py-xs border border-[#2d2d34] text-body-sm text-on-surface hover:bg-[#1a1a1e] transition-colors flex items-center gap-1">
                <span class="material-symbols-outlined text-sm">add</span> 添加服务
              </button>
            </div>
            <div class="space-y-sm">
              <div v-for="p in providers" :key="p.name" class="flex items-center justify-between p-sm border border-[#2d2d34] bg-[#0a0a0c]">
                <div class="flex items-center gap-3">
                  <div class="w-8 h-8 flex items-center justify-center text-white font-bold text-xs rounded" :class="p.iconBg">{{ p.icon }}</div>
                  <div>
                    <div class="text-body-md font-medium text-on-surface">{{ p.name }}</div>
                    <div class="text-[10px] text-zinc-500 font-code">{{ p.url }}</div>
                  </div>
                </div>
                <span class="text-[10px] px-1.5 py-0.5 border font-bold uppercase tracking-widest" :class="p.statusClass">{{ p.status }}</span>
              </div>
            </div>
          </section>

          <section class="bg-[#111114] border border-[#2d2d34] p-md">
            <h2 class="font-h2 text-h2 text-on-surface mb-md flex items-center">
              <span class="material-symbols-outlined mr-2 text-orange-500">tune</span> 应用偏好
            </h2>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-lg">
              <div>
                <label class="block text-label-caps text-zinc-500 mb-xs">界面主题</label>
                <select class="w-full bg-[#0a0a0c] border border-[#2d2d34] text-on-surface text-body-sm py-2 px-3 focus:border-primary focus:ring-0 outline-none">
                  <option>Ollama Dark (System)</option>
                  <option>Midnight Pro</option>
                  <option>High Contrast</option>
                </select>
              </div>
              <div>
                <label class="block text-label-caps text-zinc-500 mb-xs">并发任务限制</label>
                <input class="w-full bg-[#0a0a0c] border border-[#2d2d34] text-on-surface text-body-sm py-2 px-3 focus:border-primary focus:ring-0 outline-none font-code" type="number" value="8"/>
              </div>
              <div class="flex items-center justify-between col-span-2 p-sm border border-[#2d2d34] rounded-sm">
                <div>
                  <div class="text-body-md text-on-surface">自动清理缓存</div>
                  <div class="text-body-sm text-zinc-500">当本地缓存超过 10GB 时自动触发压缩。</div>
                </div>
                <div class="relative inline-flex items-center cursor-pointer">
                  <div class="w-10 h-5 bg-orange-500 rounded-full transition-colors"></div>
                  <div class="absolute left-6 top-1 w-3 h-3 bg-[#0a0a0c] rounded-full transition-all"></div>
                </div>
              </div>
            </div>
          </section>
        </div>

        <div class="col-span-12 lg:col-span-4 space-y-lg">
          <section class="bg-[#111114] border border-[#2d2d34] p-md">
            <h2 class="font-h2 text-h2 text-on-surface mb-md flex items-center">
              <span class="material-symbols-outlined mr-2 text-orange-500">terminal</span> 本地管理
            </h2>
            <div class="space-y-sm">
              <div class="p-sm bg-[#0a0a0c] border border-[#2d2d34]">
                <div class="flex justify-between items-start mb-sm">
                  <div>
                    <div class="text-body-md font-medium text-on-surface">元数据库状态</div>
                    <div class="text-[11px] text-zinc-500 font-code uppercase">Size: 1.2 GB | SQLite 3.40</div>
                  </div>
                  <button class="text-[11px] font-bold text-orange-500 hover:underline">立即压缩</button>
                </div>
                <div class="w-full bg-[#1a1a1e] h-1"><div class="bg-orange-500 h-full w-3/4"></div></div>
              </div>
              <div class="p-sm bg-[#0a0a0c] border border-[#2d2d34]">
                <div class="flex justify-between items-center mb-sm">
                  <div>
                    <div class="text-body-md font-medium text-on-surface">守护进程服务</div>
                    <div class="text-[11px] text-zinc-500 font-code uppercase">PID: 84920 | Uptime: 4d 12h</div>
                  </div>
                  <span class="flex h-2 w-2 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)]"></span>
                </div>
                <div class="grid grid-cols-2 gap-2">
                  <button class="py-1.5 border border-[#2d2d34] text-[11px] font-bold text-zinc-400 hover:bg-zinc-800">停止服务</button>
                  <button class="py-1.5 border border-orange-500/30 text-[11px] font-bold text-orange-500 hover:bg-orange-500/5">重启守护进程</button>
                </div>
              </div>
            </div>
          </section>

          <section class="grid grid-cols-2 gap-sm">
            <div class="bg-[#111114] border border-[#2d2d34] p-sm"><div class="text-label-caps text-zinc-500">API 延迟</div><div class="text-h1 font-code text-primary">24ms</div></div>
            <div class="bg-[#111114] border border-[#2d2d34] p-sm"><div class="text-label-caps text-zinc-500">CPU 占用</div><div class="text-h1 font-code text-primary">12%</div></div>
          </section>
        </div>
      </div>

      <section class="mt-xl mb-xl">
        <div class="flex items-center gap-2 mb-sm text-label-caps text-zinc-500"><span class="material-symbols-outlined text-sm">output</span> 系统控制台输出流</div>
        <div class="bg-[#050506] border border-[#2d2d34] p-md font-code text-code text-zinc-400 h-48 overflow-y-auto leading-relaxed">
          <div class="text-zinc-600">[2023-10-27 14:22:01] <span class="text-blue-500">INFO</span> Initialization complete. Engine version 1.4.2</div>
          <div class="text-zinc-600">[2023-10-27 14:22:05] <span class="text-green-500">SUCCESS</span> Connected to provider: Amazon S3 (us-east-1)</div>
          <div class="text-zinc-600">[2023-10-27 14:25:12] <span class="text-orange-500">WARN</span> API response latency spiked to 140ms in region: eu-west-1</div>
        </div>
      </section>
    </div>

    <footer class="h-16 border-t border-[#2d2d34] bg-[#111114] px-lg flex items-center justify-between">
      <div class="text-body-sm text-zinc-500">最后修改时间: 2023-10-27 14:31:45</div>
      <div class="flex gap-md">
        <button class="px-lg py-2 border border-[#2d2d34] text-on-surface hover:bg-[#1a1a1e] transition-colors text-body-sm font-medium">重置默认</button>
        <button class="px-lg py-2 bg-orange-500 text-[#0a0a0c] hover:bg-orange-400 active:scale-[0.98] transition-all text-body-sm font-bold">保存配置</button>
      </div>
    </footer>
  </div>
</template>
