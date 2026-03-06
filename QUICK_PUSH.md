# 快速推送指南（最简单方法）

## 前提条件
- 已有 GitHub 账号
- 项目已初始化 Git（✅ 已完成）

## 3 步推送代码

### 步骤 1：在 GitHub 创建私有仓库

1. 访问 https://github.com/new
2. 填写仓库名称：`tetris-game`（或任意名称）
3. 选择 **Private**（私有）
4. **不要**勾选 "Initialize this repository with a README"
5. 点击 "Create repository"

### 步骤 2：添加远程仓库

在项目根目录执行（替换 `YOUR_USERNAME` 为你的 GitHub 用户名）：

```bash
git remote add origin https://github.com/YOUR_USERNAME/tetris-game.git
```

### 步骤 3：推送代码

```bash
git push -u origin main
```

如果提示需要登录：
- Username: 输入你的 GitHub 用户名
- Password: 输入你的 Personal Access Token（不是 GitHub 密码）

### 如何获取 Personal Access Token？

1. 访问 https://github.com/settings/tokens
2. 点击 "Generate new token (classic)"
3. 填写描述（如 "tetris-game"）
4. 勾选 `repo` 权限
5. 点击 "Generate token"
6. 复制生成的 token（只显示一次，立即复制）

### 完成！

访问你的仓库：
```
https://github.com/YOUR_USERNAME/tetris-game
```

应该能看到所有代码文件。

---

## 遇到问题？

查看详细文档：`PUSH_TO_GITHUB.md`

常见问题：
- **Authentication failed**: 使用 Personal Access Token 而不是密码
- **remote origin already exists**: 执行 `git remote remove origin` 然后重新添加
- **推送被拒绝**: 执行 `git pull origin main --rebase` 然后重新推送
