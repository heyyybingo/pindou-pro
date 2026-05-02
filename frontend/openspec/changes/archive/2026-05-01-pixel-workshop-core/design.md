## Context

拼豆像素工坊是一个面向拼豆爱好者的 Web 应用，核心功能是将用户上传的图片转换为拼豆像素风格。当前前端项目已使用 React + Vite + Tailwind CSS 搭建，需要实现核心的图像处理和编辑功能。

**技术栈**:
- React 19 + TypeScript
- Vite 8 构建工具
- Tailwind CSS 4 样式框架
- Zustand 状态管理
- react-colorful 颜色选择器
- lucide-react 图标库

## Goals / Non-Goals

**Goals:**
- 实现高性能的图片到像素转换算法
- 提供直观的实时编辑体验
- 显示准确的颜色统计数据
- 支持导出高清拼豆图纸
- 保持界面响应流畅，支持大尺寸图片处理
- 界面风格卡通、色彩丰富，符合年轻用户审美

**Non-Goals:**
- 不实现用户账户系统（V1 版本）
- 不实现云端存储功能
- 不实现多图层编辑
- 不实现实时协作功能
- 不实现移动端原生应用

## Decisions

### 1. 图像处理方案：Canvas API + 纯前端处理

**选择**: 使用浏览器原生 Canvas API 进行图像处理

**理由**:
- 无需服务器端处理，降低部署复杂度
- Canvas API 性能满足需求，可处理 2000x2000 像素图片
- 浏览器原生支持，无需额外依赖

**备选方案**:
- WebGL: 性能更好但复杂度高，当前需求不需要
- 服务端处理: 增加延迟和服务器成本

**实现细节**:
```
Canvas 处理流程:
1. 创建离屏 Canvas
2. 绘制原始图片
3. getImageData() 获取像素数据
4. 处理像素数据
5. putImageData() 写回 Canvas
6. toDataURL() 导出
```

### 2. 像素转换算法：平均颜色采样

**选择**: 对每个像素块区域取平均颜色，然后映射到最近的拼豆颜色

**算法流程**:
```
输入: 原始图片像素数据, 像素大小 N
输出: 拼豆像素数据数组

1. 计算网格维度:
   gridWidth = ceil(imageWidth / N)
   gridHeight = ceil(imageHeight / N)

2. 遍历每个网格单元 (gx, gy):
   a. 计算采样区域: [gx*N, gy*N] 到 [(gx+1)*N, (gy+1)*N]
   b. 收集区域内所有像素的 RGB 值
   c. 计算平均颜色: avgR, avgG, avgB
   d. 映射到最近拼豆颜色: findNearestBeadColor(avgR, avgG, avgB)
   e. 存储: pixels[gy][gx] = { x: gx, y: gy, color: matchedColor }

3. 返回像素数据数组
```

**理由**:
- 算法简单高效，易于理解和调试
- 效果满足拼豆创作需求
- 可通过调整采样区域大小控制精度

**备选方案**:
- 中值切割算法: 效果更好但计算量大
- 机器学习: 过于复杂，不适合 V1

### 3. 拼豆颜色映射：预定义调色板 + 最近邻匹配

**选择**: 预定义常用拼豆品牌（如 Perler、Hama）的颜色表，使用欧氏距离匹配最近颜色

**颜色匹配算法**:
```
findNearestBeadColor(r, g, b):
  minDistance = Infinity
  nearestColor = null
  
  for each beadColor in palette:
    distance = sqrt(
      (r - beadColor.r)² + 
      (g - beadColor.g)² + 
      (b - beadColor.b)²
    )
    if distance < minDistance:
      minDistance = distance
      nearestColor = beadColor
  
  return nearestColor
```

**预定义调色板示例**:
```typescript
interface BeadColor {
  id: string
  name: string      // 如 "黑色", "白色", "红色"
  hex: string       // 如 "#000000"
  r: number
  g: number
  b: number
  brand: string     // 如 "Perler", "Hama"
}

const BEAD_PALETTE: BeadColor[] = [
  { id: 'black', name: '黑色', hex: '#000000', r: 0, g: 0, b: 0, brand: 'Perler' },
  { id: 'white', name: '白色', hex: '#FFFFFF', r: 255, g: 255, b: 255, brand: 'Perler' },
  { id: 'red', name: '红色', hex: '#FF0000', r: 255, g: 0, b: 0, brand: 'Perler' },
  // ... 更多颜色
]
```

**理由**:
- 符合实际拼豆制作流程
- 颜色数量有限（通常 50-100 种），匹配速度快
- 用户可手动调整不满意的颜色

### 4. 状态管理：Zustand

**选择**: 使用 Zustand 管理编辑器状态

**状态结构**:
```typescript
interface EditorState {
  // 图片状态
  originalImage: HTMLImageElement | null
  processedImageData: ImageData | null
  
  // 像素数据
  pixels: Pixel[][]
  pixelSize: number
  
  // 编辑状态
  selectedPixel: { x: number; y: number } | null
  brushColor: string
  history: Pixel[][][]  // 撤销历史
  
  // 统计数据
  colorStats: Map<string, number>
  
  // UI 状态
  isProcessing: boolean
  zoom: number
  
  // Actions
  setImage: (image: HTMLImageElement) => void
  setPixelSize: (size: number) => void
  updatePixel: (x: number, y: number, color: string) => void
  setSelectedPixel: (x: number, y: number) => void
  setBrushColor: (color: string) => void
  undo: () => void
  reset: () => void
  exportImage: (scale: number) => void
}
```

**理由**:
- 轻量级，适合当前项目规模
- 无 boilerplate，学习成本低
- 支持持久化（未来可扩展）

### 5. 组件架构

**选择**: 组件化架构，职责单一

**组件层次**:
```
App
├── Layout
│   ├── Header
│   ├── Main Content
│   └── Footer
└── Pages
    ├── Home (首页)
    └── Editor (编辑器)
        ├── EditorMain (主内容区 - 左侧)
        │   ├── PixelCanvas (像素画布)
        │   │   └── PixelCell (单个像素)
        │   └── ColorStatsPanel (统计面板)
        │       ├── StatsSummary (统计摘要)
        │       └── ColorList (颜色列表)
        └── EditorToolbar (工具栏 - 右侧)
            ├── ImageUploader (图片上传)
            ├── PixelSizeSlider (像素大小)
            ├── ColorPicker (颜色选择器)
            ├── BeadPalette (拼豆调色板)
            └── ActionButtons (操作按钮)
```

### 6. 页面布局设计

**编辑器页面布局**: 工具栏位于右侧，画布和统计面板位于左侧

**布局结构**:
```
+-----------------------------------+  +------------------+
|                                   |  |    工具栏         |
|         画布区域                    |  |                  |
|      拼豆像素图显示                 |  |  [上传图片]      |
|                                   |  |                  |
+-----------------------------------+  |  像素大小: 10px  |
|      颜色统计面板                  |  |  ============    |
|                                   |  |                  |
|  ■ 黑色: 1234                     |  |  画笔颜色        |
|  ■ 白色: 856                      |  |  [色块] #6366f1  |
|  ■ 红色: 432                      |  |                  |
|  ...                              |  |  拼豆调色板      |
|  共 3000 个拼豆，12 种颜色          |  |  [色块列表]      |
+-----------------------------------+  |                  |
                                       |  [重置] [导出]   |
                                       +------------------+
```

**布局优势**:
- 符合图像编辑软件的用户习惯（如 Photoshop、Figma）
- 画布区域占据左侧主要空间，提供更大的预览区域
- 工具栏在右侧便于右手操作（大多数用户为右利手）
- 颜色统计面板位于画布下方，便于查看同时不遮挡编辑区域

### 7. UI 设计风格

**选择**: 卡通风格，色彩丰富，符合年轻用户审美

**设计元素**:
- 圆角卡片和按钮
- 渐变色彩背景
- 可爱的图标和插画
- 柔和的阴影效果
- 生动的交互动画

**配色方案**:
- 主色: #6366f1 (Indigo)
- 辅助色: #ec4899 (Pink)
- 背景: 渐变 (从 #f0f9ff 到 #fdf2f8)
- 卡片: 白色带柔和阴影

## Risks / Trade-offs

**[风险] 大图片性能问题**
- 限制最大输入图片尺寸为 2000x2000，超出时自动缩小
- 使用离屏 Canvas 处理，避免阻塞主线程
- 考虑 V2 版本引入 Web Worker

**[风险] 颜色匹配不准确**
- 提供手动颜色调整功能，用户可修正
- 显示原始颜色和匹配颜色的对比
- 允许用户选择不同的颜色匹配算法

**[风险] Canvas 内存占用**
- 及时释放不用的 Canvas 资源
- 复用 Canvas 对象而非频繁创建
- 监控内存使用情况

**[权衡] 前端处理 vs 服务端处理**
- 选择前端处理：牺牲部分性能换取零服务器成本和即时响应
- 优点：无需服务器、即时反馈、隐私保护
- 缺点：性能受限于用户设备

**[权衡] 算法精度 vs 计算速度**
- 选择简单算法：牺牲部分精度换取流畅的用户体验
- 平均颜色采样：快速但可能丢失细节
- 可通过减小像素大小提高精度

**[权衡] 功能完整性 vs 开发复杂度**
- V1 版本专注于核心功能
- 暂不实现高级功能（多图层、协作等）
- 保持代码简洁，便于后续扩展

## Migration Plan

**部署步骤**:
1. 前端构建: `npm run build`
2. 部署静态文件到 CDN 或静态服务器
3. 配置域名和 HTTPS

**回滚策略**:
- 保留前一版本的构建产物
- 使用版本号管理部署
- 快速回滚到上一版本

## Open Questions

1. **Web Worker 优化**: V1 是否需要引入 Web Worker 处理大图片？
   - 当前决策：V1 不引入，限制图片大小
   - 后续根据用户反馈决定

2. **颜色调色板扩展**: 是否支持用户自定义颜色？
   - 当前决策：V1 使用预定义调色板
   - V2 考虑添加自定义颜色功能

3. **导出格式**: 除 PNG 外是否支持其他格式（SVG、PDF）？
   - 当前决策：V1 仅支持 PNG
   - 根据用户需求后续扩展

4. **移动端适配**: 如何优化移动端的编辑体验？
   - 当前决策：响应式布局，但编辑功能主要面向桌面
   - V2 考虑专门的移动端交互优化
