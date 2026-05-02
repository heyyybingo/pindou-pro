## ADDED Requirements

### Requirement: IndexedDB 数据库初始化
系统 SHALL 在首次访问时初始化 IndexedDB 数据库。

#### Scenario: 首次访问初始化
- **WHEN** 用户首次访问应用
- **THEN** 系统创建 IndexedDB 数据库和对象存储（projects、images）

#### Scenario: 数据库版本升级
- **WHEN** 应用版本更新导致数据结构变化
- **THEN** 系统自动执行数据迁移，保留现有数据

### Requirement: 项目数据持久化
系统 SHALL 将项目数据持久化到 IndexedDB。

#### Scenario: 保存项目
- **WHEN** 用户创建或修改项目
- **THEN** 系统将项目数据写入 IndexedDB

#### Scenario: 加载项目列表
- **WHEN** 用户访问首页
- **THEN** 系统从 IndexedDB 读取所有项目并按更新时间排序

### Requirement: 图片数据持久化
系统 SHALL 将项目图片数据持久化到 IndexedDB。

#### Scenario: 保存图片
- **WHEN** 用户上传图片或编辑像素数据
- **THEN** 系统将图片原始数据和像素数据写入 IndexedDB

#### Scenario: 加载项目图片
- **WHEN** 用户进入项目详情页
- **THEN** 系统从 IndexedDB 读取该项目的所有图片

#### Scenario: 删除图片数据
- **WHEN** 用户删除图片
- **THEN** 系统从 IndexedDB 移除该图片的所有数据
