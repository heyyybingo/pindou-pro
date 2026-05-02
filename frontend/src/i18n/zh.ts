export const zh = {
  // Navigation
  'nav.myProjects': '我的项目',
  'nav.quickCreate': '快速创作',

  // Home
  'home.hero.title1': '将照片变成',
  'home.hero.title2': '拼豆像素艺术',
  'home.hero.desc': '上传任意图片，智能转换为拼豆像素风格，获取颜色配方，开始你的创作之旅',
  'home.hero.cta': '快速创作',
  'home.howItWorks.title': 'How It Works',
  'home.howItWorks.desc': '从数字照片到实体手工，只需三步',
  'home.step.upload.title': '上传转换',
  'home.step.upload.desc': '拖入任意图片，智能像素化并映射到可用拼豆颜色',
  'home.step.edit.title': '实时编辑',
  'home.step.edit.desc': '调整调色板、网格大小，在交互式画板上手动编辑拼豆',
  'home.step.export.title': '材料清单',
  'home.step.export.desc': '获取精确的颜色和数量清单，导出图案开始制作',

  // Projects
  'projects.title': '工作区',
  'projects.subtitle': '回到你的创意拼豆作品',
  'projects.filter': '筛选',
  'projects.newProject': '新建项目',
  'projects.newProjectDesc': '开始一个空白画板',
  'projects.palettes': '个调色板',
  'projects.updated': '更新于',
  'projects.empty': '还没有项目，点击上方创建第一个项目',
  'projects.create.title': '新建项目',
  'projects.create.name': '项目名称',
  'projects.create.namePlaceholder': '我的拼豆项目',
  'projects.create.pixelSize': '默认像素大小',
  'projects.create.cancel': '取消',
  'projects.create.confirm': '创建',
  'projects.delete.title': '删除项目',
  'projects.delete.message': '确定要删除此项目吗？项目中的所有图片将被永久删除，此操作不可撤销。',
  'projects.delete.cancel': '取消',
  'projects.delete.confirm': '删除',

  // Project Detail
  'project.addImage': '添加图片',
  'project.uploadHint': '上传或拖拽图片',
  'project.uploadFormats': 'JPG、PNG、WebP',
  'project.beads': '个拼豆',
  'project.empty': '还没有图片，上传图片开始创作',
  'project.processing': '正在处理图片...',
  'project.notFound': '项目不存在',
  'project.backToList': '返回项目列表',
  'project.deleteImage.title': '删除图片',
  'project.deleteImage.message': '确定要删除此图片吗？此操作不可撤销。',

  // Project Settings
  'settings.title': '项目设置',
  'settings.pixelSize': '默认像素大小',
  'settings.autoSave': '自动保存',
  'settings.paletteTitle': '项目调色板',
  'settings.noColors': '还没有颜色',
  'settings.newPalette': '新建调色板',
  'settings.editPalette': '编辑调色板',
  'settings.deletePalette.title': '删除调色板',
  'settings.deletePalette.message': '确定要删除此调色板吗？项目中至少需要保留一个调色板。',

  // Editor
  'editor.tools': '工具',
  'editor.draw': '绘制',
  'editor.fill': '填充',
  'editor.erase': '擦除',
  'editor.upload': '上传参考图',
  'editor.uploadHint': '点击上传',
  'editor.uploadDrag': '或拖拽图片到此处',
  'editor.brushSize': '画笔大小',
  'editor.palette': '调色板',
  'editor.activeColor': '当前颜色',
  'editor.addCustomColor': '添加自定义颜色',
  'editor.save': '保存',
  'editor.undo': '撤销',
  'editor.newCanvas': '新建画布',
  'editor.cursorPosition': '光标位置',
  'editor.cursorColor': '光标颜色',
  'editor.noSelection': '--',
  'editor.colorStats': '颜色统计',
  'editor.totalBeads': '总计拼豆',
  'editor.processing': '正在处理图片...',
  'editor.loading': '加载中...',
  'editor.emptyState': '上传图片开始创作',
  'editor.emptyFormats': '支持 JPG、PNG、WebP 格式',
  'editor.export': '导出设置',
  'editor.exportScale': '尺寸',
  'editor.exportWithStats': '包含统计信息',

  // Palette Dropdown
  'palette.select': '选择调色板',

  // Color Picker
  'colorPicker.title': '选择颜色',
  'colorPicker.hex': 'HEX 值',
  'colorPicker.cancel': '取消',
  'colorPicker.add': '添加到调色板',

  // Time
  'time.justNow': '刚刚',
  'time.minutesAgo': '分钟前',
  'time.hoursAgo': '小时前',
  'time.daysAgo': '天前',

  // Common
  'common.cancel': '取消',
  'common.confirm': '确认',
  'common.delete': '删除',
  'common.edit': '编辑',
  'common.save': '保存',

  // Footer
  'footer.copyright': '© 2025 Pixel Workshop. 使用 React + Vite 构建',

  // Errors
  'error.uploadFormat': '请上传 JPG、PNG 或 WebP 格式的图片',
  'error.uploadSize': '文件大小不能超过 10MB',
  'error.uploadFailed': '图片加载失败',
} as const

export type TranslationKey = keyof typeof zh
