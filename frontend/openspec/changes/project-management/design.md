## Context

当前应用是纯前端工具，编辑状态仅存在于内存中，没有持久化。现在需要添加项目管理功能，通过 IndexedDB 实现数据持久化，让用户刷新页面后数据依然保留，同时管理多个项目和图片。

**现有架构**:
- React 19 + TypeScript + Vite 8
- Zustand 状态管理（`editorStore.ts`）
- React Router 路由（`/` 首页 + `/editor` 编辑器）
- Canvas API 图像处理（`imageProcessing.ts`）
- 拼豆调色板数据（`beadPalette.ts`）

**约束**:
- 纯前端，无后端依赖
- 使用 IndexedDB 存储所有数据
- 保持现有 UI 设计风格（Stitch 设计系统）

## Goals / Non-Goals

**Goals:**
- 实现项目 CRUD 和列表展示
- 每个项目保存多张图片，每张图片独立维护编辑状态
- 项目级颜色盘管理（新增/删除/编辑）
- 项目级默认像素大小配置
- 使用 IndexedDB 实现可靠持久化
- 编辑后自动保存

**Non-Goals:**
- 不实现云端同步
- 不实现用户账户系统
- 不实现项目导入/导出
- 不实现图片排序/分组
- 不实现撤销历史的持久化

## Decisions

### 1. IndexedDB 封装：使用 `idb` 库

**选择**: 使用 `idb` 库（Google 出品的轻量 IndexedDB 封装）

**理由**:
- 提供 Promise API，避免回调地狱
- 支持事务和索引
- 体积极小（~1.2KB gzipped）
- 社区广泛使用，稳定可靠

**备选方案**:
- Dexie.js: 功能更强大但体积更大，当前需求不需要
- 原生 IndexedDB: API 过于复杂，开发效率低

### 2. 数据模型设计

```typescript
// 项目
interface Project {
  id: string
  name: string
  defaultPixelSize: number
  palettes: Palette[]
  createdAt: number
  updatedAt: number
}

// 颜色盘
interface Palette {
  id: string
  name: string
  colors: BeadColor[]
}

// 项目图片
interface ProjectImage {
  id: string
  projectId: string
  name: string
  description: string        // 图片描述（可配置）
  originalSrc: string        // base64 data URL
  pixelSize: number
  pixels: PixelData[][]      // 像素编辑结果
  createdAt: number
  updatedAt: number
}
```

**理由**:
- 项目和图片是一对多关系，图片内嵌像素数据
- 颜色盘嵌入项目中，避免额外的关联表
- 使用时间戳排序和判断更新
- 图片支持 name + description，方便用户管理多张图片

### 3. 路由设计

```
/                            → 首页（保持不变）
/projects                    → 项目列表页
/project/:id                 → 项目详情页（图片列表 + 右侧配置面板）
/project/:id/image/:imageId  → 编辑器页面（项目模式）
```

**理由**:
- 清晰的层级关系：项目 → 图片 → 编辑
- URL 可分享和书签收藏
- 支持浏览器前进/后退

### 4. 页面布局设计（基于 Stitch UI）

**导航栏调整**:
- 去掉"首页"导航按钮
- "编辑器"改为"我的项目"，指向 `/projects`
- Logo 点击回到首页

**项目列表页** (`/projects`):
- 顶部标题 "Workspace" + 副标题
- 网格布局的项目卡片（4列 xl / 3列 lg / 2列 sm / 1列 xs）
- "New Project" 虚线卡片（居中 add 图标 + 标题 + 描述）
- 项目卡片：封面图 + 项目名 + 图片数量 + 更新时间 + 更多操作
- 使用 `tactile-card` 悬浮效果

**项目详情页** (`/project/:id`):
- 两栏布局：中间图片列表 + 右侧配置面板（w-80）
- 面包屑导航：My Projects > {项目名}
- 标题行：项目名 + "Add New Image" 按钮
- 图片网格卡片：缩略图 + 名称 + 像素数量统计
- 图片支持 name + description 编辑
- 右侧配置面板：
  - Project Palettes：调色板列表 + 颜色预览 + 添加按钮
  - Project Settings：默认像素大小下拉框 + 自动保存开关

**编辑器** (`/project/:id/image/:imageId`):
- 沿用现有编辑器布局（左导航 + 中间画布 + 右侧工具栏）
- 面包屑导航：My Projects > {项目名} > {图片名}
- 操作栏：撤销按钮 + Save 保存按钮
- 编辑后自动保存到 IndexedDB（防抖优化）

### 5. 状态管理策略

**选择**: 保持 Zustand，新增 `projectStore` 和重构 `editorStore`

**状态分离**:
- `projectStore`: 项目列表、当前项目、CRUD 操作
- `editorStore`: 当前编辑的图片状态（从项目加载/保存回项目）

**理由**:
- 职责分离，避免单一 store 过大
- 编辑器状态仍然是临时的（编辑中），保存时写回 IndexedDB
- 项目状态从 IndexedDB 加载，缓存在内存中

### 6. 图片存储策略

**选择**: 图片原始数据以 base64 Data URL 存储在 IndexedDB 中

**理由**:
- IndexedDB 支持大容量存储（通常数百 MB）
- base64 编码简单可靠
- 避免文件系统 API 的兼容性问题

**限制**:
- 单张图片 base64 可能较大，需要限制原图尺寸（已有 2000px 限制）
- IndexedDB 存储上限因浏览器而异（通常 50% 磁盘空间）

## Risks / Trade-offs

**[风险] IndexedDB 存储容量**
- 大量高分辨率图片可能耗尽存储空间
- 缓解：限制单项目图片数量（建议 50 张），显示存储使用量

**[风险] base64 编码膨胀**
- base64 编码比原始文件大 33%
- 缓解：已有图片尺寸限制（2000px），可考虑后续使用 Blob

**[权衡] 自动保存 vs 手动保存**
- 选择自动保存：编辑后自动写回 IndexedDB
- 优点：不会丢失编辑
- 缺点：频繁写入可能影响性能（可通过防抖优化）

**[权衡] 颜色盘嵌入 vs 独立存储**
- 选择嵌入项目：简化数据模型，避免关联查询
- 缺点：无法跨项目共享颜色盘（V1 不需要）
