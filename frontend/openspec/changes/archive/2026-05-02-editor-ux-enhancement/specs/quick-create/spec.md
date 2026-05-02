## NEW Requirements

### Requirement: 快速创作模式
系统 SHALL 提供快速创作模式，允许用户无需创建项目即可直接编辑拼豆图片。

#### Scenario: 进入快速创作
- **WHEN** 用户在首页点击"快速创作"按钮或在导航栏点击"快速创作"
- **THEN** 系统跳转到 /editor 页面，直接进入编辑器界面

#### Scenario: 快速创作暂存
- **WHEN** 用户在快速创作模式下编辑图片
- **THEN** 系统防抖 2 秒后将编辑状态保存到 localStorage
- **WHEN** 用户刷新浏览器
- **THEN** 系统从 localStorage 恢复上次的编辑状态

#### Scenario: 退出快速创作
- **WHEN** 用户导航离开 /editor 页面
- **THEN** localStorage 中的暂存数据保留，不清除
- **WHEN** 用户下次进入 /editor
- **THEN** 系统自动恢复上次的暂存数据

#### Scenario: 新建画布
- **WHEN** 用户在快速创作模式下点击 "New Canvas"
- **THEN** 系统清除 localStorage 中的暂存数据，重置编辑器状态

### Requirement: 快速创作持久化策略
系统 SHALL 使用 localStorage 存储快速创作的编辑状态。

#### Scenario: localStorage 存储格式
- **WHEN** 系统保存快速创作暂存
- **THEN** 使用 key "beadcraft-quick-draft"，存储 JSON 格式数据
- **THEN** 包含 pixels、pixelSize、originalSrc、brushColor、timestamp 字段

#### Scenario: 存储容量限制
- **WHEN** 图片数据超过 localStorage 容量限制
- **THEN** 系统显示警告提示用户图片过大
