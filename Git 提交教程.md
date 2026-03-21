# Git 提交与推送教程

本教程将指导您如何将本地代码更改提交到 GitHub 仓库。

## 📋 前提条件

1. ✅ 已安装 Git（本例中 Git 安装在 `D:\Git`）
2. ✅ 已配置 GitHub 账号
3. ✅ 本地代码已修改完成

## 🚀 完整流程

### 步骤 1：检查更改状态

在提交之前，先查看当前有哪些文件被修改：

```bash
D:\Git\cmd\git.exe status
```

**输出说明：**
- 红色显示：未暂存的更改（还未准备提交）
- 绿色显示：已暂存的更改（准备提交）

### 步骤 2：添加文件到暂存区

将所有修改添加到暂存区：

```bash
# 添加所有更改
D:\Git\cmd\git.exe add -A

# 或者添加指定文件
D:\Git\cmd\git.exe add 文件名
```

**常用命令：**
- `git add -A` - 添加所有更改（包括新增、修改、删除）
- `git add .` - 添加当前目录及子目录的更改
- `git add 文件名` - 添加指定文件

### 步骤 3：提交到本地仓库

将暂存区的更改提交到本地 Git 仓库：

```bash
D:\Git\cmd\git.exe commit -m "提交信息：简要描述本次更改内容"
```

**提交信息规范：**
- 使用简洁明了的描述
- 说明做了什么修改
- 例如：
  - `feat: 添加新的博客文章`
  - `fix: 修复 CSS 样式问题`
  - `docs: 更新 README 文档`
  - `refactor: 重构音乐播放器配置`

### 步骤 4：推送到 GitHub

将本地提交推送到远程仓库：

```bash
D:\Git\cmd\git.exe push
```

**推送成功后：**
- GitHub 仓库会自动更新
- 如果配置了 Netlify，会自动触发部署

## 📝 完整示例

```bash
# 1. 进入项目目录
cd c:\Users\1\Desktop\Firefly-master

# 2. 查看当前状态
D:\Git\cmd\git.exe status

# 3. 添加所有更改
D:\Git\cmd\git.exe add -A

# 4. 提交更改
D:\Git\cmd\git.exe commit -m "更新站点配置和删除旧文章"

# 5. 推送到 GitHub
D:\Git\cmd\git.exe push
```

## 🔧 常用 Git 命令速查

### 查看状态和日志
```bash
# 查看当前状态
D:\Git\cmd\git.exe status

# 查看提交历史
D:\Git\cmd\git.exe log

# 查看简洁的提交历史
D:\Git\cmd\git.exe log --oneline
```

### 撤销操作
```bash
# 撤销暂存（文件还在工作区）
D:\Git\cmd\git.exe reset HEAD 文件名

# 撤销文件修改（回到上次提交的状态）
D:\Git\cmd\git.exe checkout -- 文件名

# 撤销上一次提交
D:\Git\cmd\git.exe reset --soft HEAD~1
```

### 分支操作
```bash
# 查看当前分支
D:\Git\cmd\git.exe branch

# 创建新分支
D:\Git\cmd\git.exe branch 分支名

# 切换分支
D:\Git\cmd\git.exe checkout 分支名

# 创建并切换到新分支
D:\Git\cmd\git.exe checkout -b 分支名
```

## ⚠️ 常见问题

### 问题 1：推送失败，提示需要拉取
```bash
# 先拉取远程更新
D:\Git\cmd\git.exe pull

# 解决冲突后再次推送
D:\Git\cmd\git.exe push
```

### 问题 2：忘记添加文件
```bash
# 添加遗漏的文件
D:\Git\cmd\git.exe add 文件名

# 修改上一次提交
D:\Git\cmd\git.exe commit --amend --no-edit
```

### 问题 3：提交信息写错了
```bash
# 修改最后一次提交信息
D:\Git\cmd\git.exe commit --amend -m "正确的提交信息"
```

## 💡 最佳实践

1. **频繁提交**：每次完成一个小功能就提交一次
2. **清晰的提交信息**：让别人（和未来的自己）知道做了什么
3. **提交前测试**：确保代码能正常运行
4. **小步提交**：避免一次性提交大量更改

## 🎯 提交信息模板

```
类型：简短描述

详细描述（可选）

相关 Issue（可选）
```

**类型说明：**
- `feat` - 新功能
- `fix` - 修复 bug
- `docs` - 文档更新
- `style` - 代码格式调整
- `refactor` - 代码重构
- `test` - 测试相关
- `chore` - 构建工具、依赖管理等

## 📌 示例场景

### 场景 1：发布新文章
```bash
cd c:\Users\1\Desktop\Firefly-master
D:\Git\cmd\git.exe add src/content/posts/
D:\Git\cmd\git.exe commit -m "docs: 发布新文章 - 我的 2024 年总结"
D:\Git\cmd\git.exe push
```

### 场景 2：修改配置文件
```bash
cd c:\Users\1\Desktop\Firefly-master
D:\Git\cmd\git.exe add src/config/
D:\Git\cmd\git.exe commit -m "config: 更新音乐播放器配置"
D:\Git\cmd\git.exe push
```

### 场景 3：修复样式问题
```bash
cd c:\Users\1\Desktop\Firefly-master
D:\Git\cmd\git.exe add -A
D:\Git\cmd\git.exe commit -m "fix: 修复移动端导航栏样式问题"
D:\Git\cmd\git.exe push
```

---

**提示**：本教程文档本身不需要提交到 Git 仓库，仅供本地参考使用。
