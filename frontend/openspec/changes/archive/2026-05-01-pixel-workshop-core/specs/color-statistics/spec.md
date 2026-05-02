## ADDED Requirements

### Requirement: 显示颜色统计信息
系统 SHALL 显示拼豆图像中每种颜色的使用数量。

#### Scenario: 颜色统计面板显示
- **WHEN** 图片完成拼豆像素转换
- **THEN** 系统在统计面板中显示所有使用的颜色及其数量

#### Scenario: 统计信息更新
- **WHEN** 用户调整像素大小或编辑像素颜色
- **THEN** 系统实时更新颜色统计数据

### Requirement: 颜色详情展示
系统 SHALL 显示每种颜色的详细信息。

#### Scenario: 颜色信息展示
- **WHEN** 用户查看颜色统计
- **THEN** 系统显示每种颜色的色块、颜色名称、HEX 值和使用数量

#### Scenario: 颜色排序
- **WHEN** 统计数据加载完成
- **THEN** 系统按使用数量从多到少排序显示颜色

### Requirement: 总计统计信息
系统 SHALL 显示拼豆使用的总数统计。

#### Scenario: 总数显示
- **WHEN** 颜色统计加载完成
- **THEN** 系统显示拼豆总数、颜色种类数

#### Scenario: 统计摘要
- **WHEN** 用户查看统计面板顶部
- **THEN** 系统显示"共 X 个拼豆，Y 种颜色"的摘要信息
