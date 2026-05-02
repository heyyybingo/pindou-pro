## 1. 数据层：IndexedDB 存储

- [x] 1.1 安装 `idb` 依赖，创建 `src/db/index.ts` 数据库初始化模块
- [x] 1.2 定义 IndexedDB schema（projects、images 两个 object store）
- [x] 1.3 实现项目 CRUD 数据库操作（`src/db/projects.ts`）
- [x] 1.4 实现图片 CRUD 数据库操作（`src/db/images.ts`）

## 2. 类型定义与状态管理

- [x] 2.1 更新 `src/types/index.ts` 添加 Project、Palette、ProjectImage 类型（图片含 name + description）
- [x] 2.2 创建 `src/stores/projectStore.ts` 管理项目列表和当前项目状态
- [x] 2.3 重构 `src/stores/editorStore.ts` 适配项目上下文（加载/保存图片数据）

## 3. 导航栏调整

- [x] 3.1 更新 `Layout.tsx`：去掉"首页"导航按钮，"编辑器"改为"我的项目"指向 `/projects`
- [x] 3.2 Logo 点击保持回到首页逻辑
- [x] 3.3 首页"开始创作"按钮改为跳转到 `/projects`

## 4. 项目列表页（Stitch 设计：网格卡片，无侧栏）

- [x] 4.1 创建 `src/pages/Projects.tsx` 项目列表页面
- [x] 4.2 实现 "Workspace" 标题 + 副标题 + Filter 按钮
- [x] 4.3 实现 "New Project" 虚线卡片（居中 add 图标 + "New Project" + "Start a blank board"）
- [x] 4.4 实现项目卡片组件（封面图 + 项目名 + 图片数量 + 更新时间 + more_vert 菜单）
- [x] 4.5 使用 `tactile-card` CSS 效果（hover 时 translateY + border 变化）
- [x] 4.6 实现新建项目对话框（输入名称、设置默认像素大小）
- [x] 4.7 实现项目删除（通过 more_vert 菜单）
- [x] 4.8 实现空状态引导提示

## 5. 项目详情页（两栏布局：图片列表 + 右侧配置面板）

- [x] 5.1 创建 `src/pages/ProjectDetail.tsx` 项目详情页面
- [x] 5.2 实现面包屑导航：My Projects > {项目名}
- [x] 5.3 实现标题行：项目名 + "Add New Image" 按钮
- [x] 5.4 实现图片网格卡片（缩略图 + 名称 + 像素数量统计）
- [x] 5.5 实现图片名称/描述编辑功能（可配置）
- [x] 5.6 实现图片上传功能（保存到当前项目）
- [x] 5.7 实现图片删除功能（带确认）
- [x] 5.8 实现点击图片跳转到编辑器 `/project/:id/image/:imageId`

## 6. 右侧配置面板

- [x] 6.1 创建 `src/components/ProjectPalettePanel.tsx` 调色板面板组件
- [x] 6.2 实现调色板列表展示（名称 + 颜色圆点预览）
- [x] 6.3 实现新增调色板功能
- [x] 6.4 实现编辑调色板颜色（添加/删除颜色）
- [x] 6.5 实现删除调色板功能（至少保留一个）
- [x] 6.6 创建 `src/components/ProjectSettingsPanel.tsx` 设置面板组件
- [x] 6.7 实现默认像素大小下拉选择（5px/10px/15px）
- [x] 6.8 实现自动保存开关

## 7. 编辑器适配（项目模式）

- [x] 7.1 重构编辑器路由为 `/project/:projectId/image/:imageId`
- [x] 7.2 实现面包屑导航：My Projects > {项目名} > {图片名}
- [x] 7.3 实现操作栏：撤销按钮 + Save 保存按钮
- [x] 7.4 编辑器从项目加载图片数据和颜色盘
- [x] 7.5 编辑器中实现调色板切换功能（从项目调色板中选择）
- [x] 7.6 编辑操作后自动保存到 IndexedDB（防抖优化）

## 8. 路由与集成

- [x] 8.1 更新 `App.tsx` 路由配置（添加项目相关路由）
- [x] 8.2 实现路由守卫（项目/图片不存在时跳转到项目列表）
- [ ] 8.3 测试完整流程：创建项目 → 上传图片 → 编辑 → 保存 → 刷新恢复
- [ ] 8.4 测试调色板管理和项目设置
