<script setup lang="ts">
// Complete restoration of prototype structure.
</script>

<template>
  <main class="flex-1 p-lg space-y-lg overflow-y-auto transition-colors duration-200">
    <!-- Statistics Bento Grid -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter">
      <!-- Stat Card: Total Storage -->
      <div class="bg-surface-container border border-[#2d2d34] p-md flex flex-col gap-sm hover:border-[#44444c] transition-all">
        <div class="flex justify-between items-start">
          <span class="font-label-caps text-[11px] text-zinc-500 font-bold uppercase tracking-widest">存储总量</span>
          <span class="material-symbols-outlined text-primary text-lg">database</span>
        </div>
        <div class="flex items-baseline gap-2 mt-2">
          <span class="text-[24px] font-bold text-on-surface">12.4</span>
          <span class="font-label-caps text-zinc-500 uppercase text-[11px]">TB</span>
        </div>
        <div class="mt-4">
          <div class="w-full h-1 bg-[#1a1a1e]">
            <div class="bg-primary h-full" style="width: 65%"></div>
          </div>
          <div class="flex justify-between mt-1 text-[10px] font-code text-zinc-600">
            <span>已用 65%</span>
            <span>剩余 4.3 TB</span>
          </div>
        </div>
      </div>

      <!-- Stat Card: Buckets -->
      <div class="bg-surface-container border border-[#2d2d34] p-md flex flex-col gap-sm hover:border-[#44444c] transition-all">
        <div class="flex justify-between items-start">
          <span class="font-label-caps text-[11px] text-zinc-500 font-bold uppercase tracking-widest">存储桶数量</span>
          <span class="material-symbols-outlined text-primary text-lg">folder_shared</span>
        </div>
        <div class="flex items-baseline gap-2 mt-2">
          <span class="text-[24px] font-bold text-on-surface">42</span>
        </div>
        <div class="mt-4 flex items-center gap-2">
          <span class="bg-green-500/10 text-green-500 text-[9px] font-bold px-1.5 py-0.5 rounded-sm">ACTIVE</span>
          <span class="text-[10px] text-zinc-600 font-code">2个新增(过去24h)</span>
        </div>
      </div>

      <!-- Stat Card: Active Transfers -->
      <div class="bg-surface-container border border-[#2d2d34] p-md flex flex-col gap-sm hover:border-[#44444c] transition-all">
        <div class="flex justify-between items-start">
          <span class="font-label-caps text-[11px] text-zinc-500 font-bold uppercase tracking-widest">活动传输</span>
          <span class="material-symbols-outlined text-primary text-lg">sync_alt</span>
        </div>
        <div class="flex items-baseline gap-2 mt-2">
          <span class="text-[24px] font-bold text-on-surface">8</span>
          <span class="text-xs text-zinc-500 ml-1">任务</span>
        </div>
        <div class="mt-4 flex items-center gap-3">
          <span class="text-[10px] text-zinc-500 font-code">当前速率:</span>
          <span class="text-[11px] font-bold text-orange-400">450 MB/s</span>
        </div>
      </div>

      <!-- Stat Card: System Health -->
      <div class="bg-surface-container border border-[#2d2d34] p-md flex flex-col gap-sm hover:border-[#44444c] transition-all">
        <div class="flex justify-between items-start">
          <span class="font-label-caps text-[11px] text-zinc-500 font-bold uppercase tracking-widest">系统健康状况</span>
          <span class="material-symbols-outlined text-green-500 text-lg">check_circle</span>
        </div>
        <div class="flex items-baseline gap-2 mt-2">
          <span class="text-[24px] font-bold text-on-surface">良好</span>
        </div>
        <div class="mt-4 flex items-center gap-4">
          <div class="flex flex-col">
            <span class="text-[9px] text-zinc-600 font-bold uppercase">CPU</span>
            <span class="text-[11px] text-zinc-300">12%</span>
          </div>
          <div class="flex flex-col">
            <span class="text-[9px] text-zinc-600 font-bold uppercase">RAM</span>
            <span class="text-[11px] text-zinc-300">4.2G</span>
          </div>
          <div class="flex flex-col">
            <span class="text-[9px] text-zinc-600 font-bold uppercase">UPTIME</span>
            <span class="text-[11px] text-zinc-300">14d</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Growth Chart & Snapshot -->
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-gutter">
      <div class="lg:col-span-2 bg-surface-container border border-[#2d2d34] p-lg">
        <div class="flex justify-between items-center mb-8">
          <div>
            <h2 class="text-[20px] font-bold text-on-surface">全球存储增长趋势</h2>
            <p class="text-sm text-zinc-500">过去 30 天的数据同步与存储增长曲线</p>
          </div>
        </div>
        <div class="relative h-[240px] w-full flex items-end justify-between gap-1 px-2">
          <div v-for="h in [20,25,22,30,35,32,45,50,55,52,65,75,85,100]" :key="h" 
               class="flex-1 bg-orange-500/10 border-t border-orange-500/20 hover:bg-orange-500/30 transition-all" 
               :style="{ height: h + '%' }"></div>
        </div>
        <div class="flex justify-between mt-4 font-code text-[10px] text-zinc-600 uppercase">
          <span>10月01日</span>
          <span>10月15日</span>
          <span>今日</span>
        </div>
      </div>

      <div class="bg-surface-container border border-[#2d2d34] flex flex-col">
        <div class="p-md border-b border-[#2d2d34] bg-[#131317]">
          <h3 class="text-[14px] font-bold text-on-surface uppercase tracking-wider">活跃传输监控</h3>
        </div>
        <div class="flex-1 overflow-y-auto p-md space-y-4">
          <div v-for="t in [ {n:'dataset_v2.zip', p:75, s:'12 MB/s'}, {n:'backup_db.sql', p:32, s:'45 MB/s'} ]" :key="t.n" class="flex flex-col gap-1">
            <div class="flex justify-between text-[11px]">
              <span class="text-zinc-300 font-medium truncate">{{t.n}}</span>
              <span class="text-orange-400 font-code">{{t.p}}%</span>
            </div>
            <div class="w-full h-1 bg-[#1a1a1e] overflow-hidden">
              <div class="bg-orange-500 h-full" :style="{width: t.p + '%'}"></div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- System Logs -->
    <section class="bg-[#050506] border border-[#2d2d34] overflow-hidden flex flex-col">
      <div class="px-md py-sm bg-[#111114] border-b border-[#2d2d34] flex items-center gap-2">
        <span class="material-symbols-outlined text-zinc-500 text-sm">terminal</span>
        <span class="text-[10px] font-bold uppercase tracking-wider text-zinc-400">系统日志</span>
      </div>
      <div class="p-md h-48 overflow-y-auto font-code text-[12px] bg-[#050506] text-[#f8f9fa] leading-relaxed">
        <div class="flex gap-4">
          <span class="text-zinc-600">[2023-10-24 14:22:01]</span>
          <span class="text-green-500">INFO</span>
          <span>挂载点 /mnt/data_01 连接成功。响应延迟: 12ms</span>
        </div>
        <div class="flex gap-4 animate-pulse">
          <span class="text-zinc-600">[2023-10-24 14:28:10]</span>
          <span class="text-orange-400">RUNNING</span>
          <span>正在同步全局路由表信息...</span>
        </div>
      </div>
    </section>
  </main>
</template>
