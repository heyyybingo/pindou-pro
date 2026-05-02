## MODIFIED Requirements

### Requirement: 编辑器布局调整
系统 SHALL 移除编辑器左侧导航栏，优化编辑器布局。

#### Scenario: 移除左侧导航栏
- **WHEN** 编辑器页面渲染（项目模式和快速创作模式）
- **THEN** 不显示 EditorNavRail 左侧导航栏
- **THEN** 画布区域占据左侧全部空间

### Requirement: 编辑器右侧栏优化
系统 SHALL 优化编辑器右侧栏的布局和功能。

#### Scenario: 光标信息固定显示
- **WHEN** 用户在画布上悬停鼠标
- **THEN** 右侧栏顶部固定区域显示光标坐标和颜色信息
- **WHEN** 用户移出画布
- **THEN** 该区域显示占位信息，不改变布局

#### Scenario: 工具状态同步
- **WHEN** 用户在右侧栏切换工具
- **THEN** 画布的鼠标样式和交互行为同步更新
- **THEN** Draw 显示十字光标，Fill 显示十字光标，Erase 显示擦除光标
