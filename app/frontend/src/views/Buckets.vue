<script setup lang="ts">
const buckets = [
  { name: 'prod-assets-v4', provider: 'AWS S3', region: 'us-east-1', size: '4.2 TB', status: 'RUNNING', statusClass: 'bg-primary/10 text-primary border-primary/20' },
  { name: 'global-models-mirror', provider: 'GCP CS', region: 'asia-east2', size: '128.5 GB', status: 'IDLE', statusClass: 'bg-zinc-500/10 text-zinc-500 border-zinc-500/20' },
  { name: 'backup-cold-storage', provider: 'Azure Blob', region: 'northeurope', size: '8.9 PB', status: 'RUNNING', statusClass: 'bg-primary/10 text-primary border-primary/20' },
  { name: 'user-metadata-cache', provider: 'AWS S3', region: 'eu-central-1', size: '12.2 GB', status: 'ERROR', statusClass: 'bg-error/10 text-error border-error/20' },
]
</script>

<template>
  <div class="flex-1 overflow-y-auto p-lg bg-background flex flex-col gap-lg transition-colors duration-200">
    <!-- Statistics Cards - Bento Layout -->
    <section class="grid grid-cols-1 md:grid-cols-4 gap-gutter">
      <div v-for="i in [ {t:'总存储量', v:'12.4', u:'PB', i:'storage'}, {t:'活跃桶数', v:'142', u:'UNIT', i:'cloud_done'}, {t:'平均延迟', v:'24', u:'ms', i:'speed'}, {t:'流出成本', v:'$1,240', u:'USD', i:'payments'} ]" :key="i.t" 
           class="bg-card border border-border p-md flex flex-col justify-between hover:border-zinc-500 transition-all">
        <div class="flex justify-between items-start mb-4">
          <span class="text-zinc-500 font-label-caps text-[11px] font-bold uppercase tracking-widest">{{ i.t }}</span>
          <span class="material-symbols-outlined text-primary text-[20px]">{{ i.i }}</span>
        </div>
        <div>
          <div class="text-3xl font-bold text-on-surface">{{ i.v }} <span class="text-zinc-500 text-xs font-normal ml-1">{{ i.u }}</span></div>
        </div>
      </div>
    </section>

    <!-- Bucket Table Section -->
    <section class="bg-card border border-border flex flex-col overflow-hidden shadow-sm">
      <div class="p-md border-b border-border flex justify-between items-center bg-surface">
        <h2 class="text-lg font-bold text-on-surface">存储桶实例</h2>
        <div class="flex gap-2">
          <button class="bg-primary-container text-white px-4 py-1.5 text-[11px] font-bold uppercase tracking-wider transition-opacity active:opacity-80 flex items-center gap-2">
            <span class="material-symbols-outlined text-[16px]">add</span> 新建存储桶
          </button>
        </div>
      </div>
      <div class="overflow-x-auto">
        <table class="w-full text-left border-collapse">
          <thead class="bg-background">
            <tr>
              <th class="px-md py-3 font-label-caps text-[11px] font-bold text-zinc-500 border-b border-border uppercase tracking-widest">名称</th>
              <th class="px-md py-3 font-label-caps text-[11px] font-bold text-zinc-500 border-b border-border uppercase tracking-widest">提供商</th>
              <th class="px-md py-3 font-label-caps text-[11px] font-bold text-zinc-500 border-b border-border uppercase tracking-widest">状态</th>
              <th class="px-md py-3 font-label-caps text-[11px] font-bold text-zinc-500 border-b border-border uppercase tracking-widest text-right">操作</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-border">
            <tr v-for="b in buckets" :key="b.name" class="hover:bg-background transition-colors group">
              <td class="px-md py-4">
                <div class="flex items-center gap-3">
                  <span class="material-symbols-outlined text-zinc-500">folder</span>
                  <span class="font-code text-on-surface">{{ b.name }}</span>
                </div>
              </td>
              <td class="px-md py-4 text-sm text-zinc-500">{{ b.provider }} <span class="text-[10px] ml-1 opacity-50">{{b.region}}</span></td>
              <td class="px-md py-4">
                <span class="px-2 py-0.5 rounded-sm text-[10px] font-bold tracking-widest border" :class="b.statusClass">{{ b.status }}</span>
              </td>
              <td class="px-md py-4 text-right">
                <button class="text-zinc-500 hover:text-primary transition-colors">
                  <span class="material-symbols-outlined">more_vert</span>
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <!-- System Log Footer -->
    <footer class="h-48 border border-border bg-card flex flex-col">
      <div class="px-6 py-2 border-b border-border bg-surface flex items-center justify-between">
        <div class="flex items-center gap-3">
          <span class="text-[11px] font-bold uppercase text-zinc-500 font-label-caps">系统日志流</span>
          <span class="h-2 w-2 rounded-full bg-primary animate-pulse"></span>
        </div>
      </div>
      <div class="flex-grow overflow-y-auto p-md font-code text-[12px] text-zinc-500 leading-relaxed bg-background/30">
        <div><span class="text-zinc-600">[2023-10-27 14:22:01]</span> <span class="text-primary">INFO</span> 初始化存储管理器核心 v2.4.0-stable...</div>
        <div><span class="text-zinc-600">[2023-10-27 14:22:02]</span> <span class="text-primary">INFO</span> 正在连接到 AWS S3 (us-east-1)... 成功</div>
      </div>
    </footer>
  </div>
</template>
