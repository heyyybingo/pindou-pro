## Why

当前应用没有数据持久化，所有编辑状态仅存在于内存中。通过引入 IndexedDB 存储层，项目管理功能让用户创建多个项目，每个项目保存多张图片和自定义颜色盘，刷新页面后数据依然保留。首页保持不变，新增"我的项目"入口。

## What Changes

- 首页保持不变（Hero + 特性介绍）
- 导航栏调整：去掉"首页"按钮，"编辑器"改为"我的项目"
- 新增项目列表页：展示所有项目，支持创建/删除项目
- 新增项目详情页：项目内图片列表 + 颜色盘管理 + 项目设置
- 编辑器路由改为 `/project/:projectId/image/:imageId`
- 项目内保存多张图片，每张图片独立维护像素编辑状态
- 项目级颜色盘管理（新增/删除/编辑颜色盘）
- 项目级默认像素大小配置
- 使用 IndexedDB 实现纯前端数据持久化

## Capabilities

### New Capabilities

- `project-crud`: 项目的创建、编辑、删除和列表展示
- `project-storage`: IndexedDB 数据持久化层
- `project-images`: 项目内图片管理（上传、删除、列表、选择编辑）
- `project-palettes`: 项目级颜色盘管理
- `project-settings`: 项目级配置（默认像素大小）

### Modified Capabilities

- `pixel-editor`: 编辑器适配项目上下文，从项目加载图片和颜色盘
- `image-upload`: 上传流程关联到项目

## Impact

- **新增依赖**: `idb`
- **路由变更**: 新增 `/projects`、`/project/:id`、`/project/:id/image/:imageId`
- **导航变更**: 去掉"首页"导航，"编辑器"改为"我的项目"
- **首页**: 保持不变
- **状态管理**: 新增 `projectStore`，重构 `editorStore`
