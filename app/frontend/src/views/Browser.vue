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
  <div class="flex-1 flex overflow-hidden bg-background">
    <section class="flex-1 flex flex-col min-w-0">
      <div class="px-6 py-4 flex justify-between items-center border-b border-[#2d2d34]/50">
        <nav class="flex items-center text-sm gap-2 text-zinc-500">
          <template v-for="(crumb, index) in breadcrumbs" :key="index">
            <span v-if="crumb.isIcon" class="material-symbols-outlined text-[18px] hover:text-orange-500 cursor-pointer">{{ crumb.name }}</span>
            <span v-else :class="crumb.active ? 'text-on-surface font-medium' : 'hover:text-orange-500 cursor-pointer'">{{ crumb.name }}</span>
            <span v-if="index < breadcrumbs.length - 1" class="material-symbols-outlined text-[16px]">chevron_right</span>
          </template>
        </nav>
        <div class="flex items-center gap-3">
          <button class="flex items-center gap-2 bg-[#ff8c00] text-[#0a0a0c] px-3 py-1.5 rounded font-medium text-sm hover:opacity-90 active:scale-95 transition-all">
            <span class="material-symbols-outlined text-[18px]">upload</span> 上传
          </button>
          <button class="flex items-center gap-2 border border-[#2d2d34] text-on-surface px-3 py-1.5 rounded font-medium text-sm hover:bg-[#111114] transition-colors">
            <span class="material-symbols-outlined text-[18px]">create_new_folder</span> 新建文件夹
          </button>
        </div>
      </div>
      <div class="flex-1 overflow-y-auto px-6">
        <table class="w-full text-left border-separate border-spacing-0">
          <thead class="sticky top-0 bg-background z-10">
            <tr class="text-zinc-500 font-label-caps text-[11px] border-b border-[#2d2d34]">
              <th class="py-4 font-bold border-b border-[#2d2d34] w-12 text-center"><input type="checkbox" class="accent-orange-500"/></th>
              <th class="py-4 font-bold border-b border-[#2d2d34]">名称</th>
              <th class="py-4 font-bold border-b border-[#2d2d34] w-32">大小</th>
              <th class="py-4 font-bold border-b border-[#2d2d34] w-48">最后修改时间</th>
              <th class="py-4 font-bold border-b border-[#2d2d34] w-12"></th>
            </tr>
          </thead>
          <tbody class="text-sm">
            <tr v-for="file in files" :key="file.name" 
                class="group transition-colors cursor-pointer border-b border-[#2d2d34]/30"
                :class="file.active ? 'bg-[#1a1a1e] border-l-2 border-l-orange-500' : 'hover:bg-[#111114]'">
              <td class="py-3 text-center border-b border-[#2d2d34]/30"><input :checked="file.active" type="checkbox" class="accent-orange-500"/></td>
              <td class="py-3 border-b border-[#2d2d34]/30">
                <div class="flex items-center gap-3">
                  <span class="material-symbols-outlined" :class="file.type === 'folder' ? 'text-orange-500/80' : 'text-zinc-500'">{{ file.type === 'folder' ? 'folder' : (file.icon || 'description') }}</span>
                  <span :class="file.active ? 'text-orange-500 font-medium' : 'text-on-surface group-hover:text-orange-500'">{{ file.name }}</span>
                </div>
              </td>
              <td class="py-3 border-b border-[#2d2d34]/30 text-zinc-500">{{ file.size }}</td>
              <td class="py-3 border-b border-[#2d2d34]/30 font-code text-xs text-zinc-500">{{ file.modified }}</td>
              <td class="py-3 text-right border-b border-[#2d2d34]/30 px-2">
                <span class="material-symbols-outlined text-zinc-600 group-hover:text-zinc-300">more_vert</span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <div class="px-6 py-4 bg-[#111114] border-t border-[#2d2d34] flex items-center gap-6">
        <div class="flex-1 max-w-md">
          <div class="flex justify-between items-center mb-1.5">
            <span class="text-xs font-medium text-on-surface flex items-center gap-2">
              <span class="material-symbols-outlined text-[14px] text-orange-500">sync</span> 正在上传: config_backup.tar.gz
            </span>
            <span class="text-xs font-code text-orange-500">68%</span>
          </div>
          <div class="w-full h-1 bg-[#1a1a1e] overflow-hidden">
            <div class="h-full bg-orange-500" style="width: 68%"></div>
          </div>
        </div>
        <div class="flex items-center gap-4 text-xs text-zinc-500 border-l border-[#2d2d34] pl-6">
          <div class="flex flex-col"><span class="text-[10px] uppercase font-bold text-zinc-600">速度</span><span class="font-code text-zinc-300">12.5 MB/s</span></div>
          <div class="flex flex-col"><span class="text-[10px] uppercase font-bold text-zinc-600">剩余时间</span><span class="font-code text-zinc-300">00:14</span></div>
        </div>
      </div>
    </section>
    <aside class="w-80 border-l border-[#2d2d34] bg-[#111114] flex flex-col p-6 overflow-y-auto">
      <h3 class="text-sm font-bold uppercase tracking-widest text-orange-500 font-label-caps mb-6">对象详情</h3>
      <div class="w-full aspect-video bg-[#0a0a0c] border border-[#2d2d34] mb-6 flex items-center justify-center relative group overflow-hidden">
        <div class="absolute inset-0 bg-gradient-to-t from-[#111114] to-transparent"></div>
        <span class="material-symbols-outlined text-4xl text-zinc-700">description</span>
      </div>
      <div class="space-y-6">
        <div>
          <label class="text-[10px] uppercase font-bold text-zinc-500 font-label-caps block mb-1">文件名</label>
          <p class="text-on-surface font-medium break-all text-sm">model-weights-final.safetensors</p>
        </div>
        <div class="grid grid-cols-2 gap-4">
          <div><label class="text-[10px] uppercase font-bold text-zinc-500 font-label-caps block mb-1">类型</label>
          <span class="bg-orange-500/10 text-orange-500 text-[10px] font-bold px-2 py-0.5 rounded border border-orange-500/20 uppercase">SAFETENSORS</span></div>
          <div><label class="text-[10px] uppercase font-bold text-zinc-500 font-label-caps block mb-1">存储类型</label>
          <span class="bg-zinc-500/10 text-zinc-400 text-[10px] font-bold px-2 py-0.5 rounded border border-[#2d2d34] uppercase">STANDARD</span></div>
        </div>
        <div class="pt-6 border-t border-[#2d2d34] space-y-3">
          <button class="w-full flex items-center justify-center gap-2 border border-[#2d2d34] text-on-surface py-2 rounded text-sm hover:bg-[#1a1a1e] transition-colors">
            <span class="material-symbols-outlined text-[18px]">download</span> 下载
          </button>
          <button class="w-full flex items-center justify-center gap-2 border border-[#2d2d34] text-on-surface py-2 rounded text-sm hover:bg-[#1a1a1e] transition-colors">
            <span class="material-symbols-outlined text-[18px]">link</span> 分享链接
          </button>
          <button class="w-full flex items-center justify-center gap-2 border border-error/30 text-error/80 py-2 rounded text-sm hover:bg-error/5 transition-colors">
            <span class="material-symbols-outlined text-[18px]">delete</span> 删除
          </button>
        </div>
      </div>
    </aside>
  </div>
</template>
