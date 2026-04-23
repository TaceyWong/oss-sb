<script setup lang="ts">
const breadcrumbs = [
  { name: 'home', isIcon: true },
  { name: 'models', isIcon: false },
  { name: 'llama-3-v2', isIcon: false, active: true },
]

const files = [
  { name: 'checkpoints', type: 'folder', size: '--', modified: '2023-11-20 14:32' },
  { name: 'model-weights-final.safetensors', type: 'file', size: '14.2 GB', modified: '2023-11-22 09:15', active: true, icon: 'description' },
  { name: 'preview-visualization.png', type: 'file', size: '2.4 MB', modified: '2023-11-21 18:44', icon: 'image' },
  { name: 'README.md', type: 'file', size: '12 KB', modified: '2023-11-19 10:02', icon: 'article' },
]
</script>

<template>
  <div class="flex-1 flex overflow-hidden bg-background transition-colors duration-200">
    <!-- File List Panel -->
    <section class="flex-1 flex flex-col min-w-0">
      <div class="px-6 py-4 flex justify-between items-center border-b border-border">
        <nav class="flex items-center text-sm gap-2 text-zinc-500">
          <template v-for="(crumb, index) in breadcrumbs" :key="index">
            <span v-if="crumb.isIcon" class="material-symbols-outlined text-[18px] hover:text-primary cursor-pointer">{{ crumb.name }}</span>
            <span v-else :class="crumb.active ? 'text-on-surface font-medium' : 'hover:text-primary cursor-pointer'">{{ crumb.name }}</span>
            <span v-if="index < breadcrumbs.length - 1" class="material-symbols-outlined text-[16px]">chevron_right</span>
          </template>
        </nav>
        <div class="flex items-center gap-3">
          <button class="flex items-center gap-2 bg-primary-container text-white px-3 py-1.5 rounded font-medium text-sm hover:opacity-90 active:scale-95 transition-all shadow-sm">
            <span class="material-symbols-outlined text-[18px]">upload</span> 上传
          </button>
          <button class="flex items-center gap-2 border border-border bg-card text-on-surface px-3 py-1.5 rounded font-medium text-sm hover:bg-surface transition-colors shadow-sm">
            <span class="material-symbols-outlined text-[18px]">create_new_folder</span> 新建
          </button>
        </div>
      </div>
      <div class="flex-1 overflow-y-auto scrollbar-hide px-6">
        <table class="w-full text-left border-separate border-spacing-0">
          <thead class="sticky top-0 bg-background z-10">
            <tr class="text-zinc-500 font-label-caps text-[11px] border-b border-border uppercase tracking-widest">
              <th class="py-4 font-bold border-b border-border w-12 text-center"><input type="checkbox" class="accent-primary"/></th>
              <th class="py-4 font-bold border-b border-border">名称</th>
              <th class="py-4 font-bold border-b border-border w-32">大小</th>
              <th class="py-4 font-bold border-b border-border w-48">最后修改时间</th>
              <th class="py-4 font-bold border-b border-border w-12"></th>
            </tr>
          </thead>
          <tbody class="text-sm">
            <tr v-for="file in files" :key="file.name" 
                class="group transition-colors cursor-pointer border-b border-border/30"
                :class="file.active ? 'bg-surface border-l-2 border-l-primary' : 'hover:bg-card'">
              <td class="py-3 text-center border-b border-border/30"><input :checked="file.active" type="checkbox" class="accent-primary"/></td>
              <td class="py-3 border-b border-border/30">
                <div class="flex items-center gap-3">
                  <span class="material-symbols-outlined" :class="file.type === 'folder' ? 'text-primary' : 'text-zinc-500'">{{ file.type === 'folder' ? 'folder' : (file.icon || 'description') }}</span>
                  <span :class="file.active ? 'text-primary font-medium' : 'text-on-surface group-hover:text-primary'">{{ file.name }}</span>
                </div>
              </td>
              <td class="py-3 border-b border-border/30 text-zinc-500">{{ file.size }}</td>
              <td class="py-3 border-b border-border/30 font-code text-xs text-zinc-500">{{ file.modified }}</td>
              <td class="py-3 text-right border-b border-border/30 px-2">
                <span class="material-symbols-outlined text-zinc-600 group-hover:text-primary">more_vert</span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <!-- Uploading Banner -->
      <div class="px-6 py-4 bg-card border-t border-border flex items-center gap-6">
        <div class="flex-1 max-w-md">
          <div class="flex justify-between items-center mb-1.5">
            <span class="text-xs font-medium text-on-surface flex items-center gap-2">
              <span class="material-symbols-outlined text-[14px] text-primary">sync</span> 正在上传: config_backup.tar.gz
            </span>
            <span class="text-xs font-code text-primary">68%</span>
          </div>
          <div class="w-full h-1 bg-container overflow-hidden">
            <div class="h-full bg-primary-container" style="width: 68%"></div>
          </div>
        </div>
      </div>
    </section>
    <!-- Detail Aside -->
    <aside class="w-80 border-l border-border bg-card flex flex-col p-6 overflow-y-auto">
      <h3 class="text-sm font-bold uppercase tracking-widest text-primary font-label-caps mb-6">对象详情</h3>
      <div class="w-full aspect-video bg-background border border-border mb-6 flex items-center justify-center relative group overflow-hidden">
        <div class="absolute inset-0 bg-gradient-to-t from-bg-card to-transparent"></div>
        <span class="material-symbols-outlined text-4xl text-zinc-700">description</span>
      </div>
      <div class="space-y-6">
        <div>
          <label class="text-[10px] uppercase font-bold text-zinc-500 font-label-caps block mb-1">文件名</label>
          <p class="text-on-surface font-medium break-all text-sm">model-weights-final.safetensors</p>
        </div>
        <div class="grid grid-cols-2 gap-4">
          <div><label class="text-[10px] uppercase font-bold text-zinc-500 font-label-caps block mb-1">类型</label>
          <span class="bg-primary/10 text-primary text-[10px] font-bold px-2 py-0.5 rounded border border-primary/20 uppercase">SAFETENSORS</span></div>
          <div><label class="text-[10px] uppercase font-bold text-zinc-500 font-label-caps block mb-1">等级</label>
          <span class="bg-zinc-500/10 text-zinc-500 text-[10px] font-bold px-2 py-0.5 rounded border border-border uppercase">STANDARD</span></div>
        </div>
        <div class="pt-6 border-t border-border space-y-3">
          <button class="w-full flex items-center justify-center gap-2 border border-border text-on-surface py-2 rounded text-sm hover:bg-surface transition-colors shadow-sm">
            <span class="material-symbols-outlined text-[18px]">download</span> 下载
          </button>
          <button class="w-full flex items-center justify-center gap-2 border border-error/30 text-error/80 py-2 rounded text-sm hover:bg-error/5 transition-colors">
            <span class="material-symbols-outlined text-[18px]">delete</span> 删除
          </button>
        </div>
      </div>
    </aside>
  </div>
</template>
