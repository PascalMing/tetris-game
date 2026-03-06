# 推送代码到 GitHub 私有库

## 方法一：使用 GitHub CLI（推荐）

### 1. 安装 GitHub CLI

**Windows:**
```bash
winget install --id GitHub.cli
```

**macOS:**
```bash
brew install gh
```

**Linux:**
```bash
curl -fsSL https://cli.github.com/packages/githubcli-archive-keyring.gpg | sudo dd of=/usr/share/keyrings/githubcli-archive-keyring.gpg
echo "deb [arch=$(dpkg --print-architecture) signed-by=/usr/share/keyrings/githubcli-archive-keyring.gpg] https://cli.github.com/packages stable main" | sudo tee /etc/apt/sources.list.d/github-cli.list > /dev/null
sudo apt update
sudo apt install gh
```

### 2. 登录 GitHub

```bash
gh auth login
```

按提示选择：
1. GitHub.com
2. HTTPS
3. Login with a web browser

### 3. 创建私有仓库并推送

```bash
# 在项目根目录执行
gh repo create tetris-game --private --source=. --remote=origin --push
```

这会：
- 在 GitHub 创建一个名为 `tetris-game` 的私有仓库
- 添加远程仓库 `origin`
- 推送代码到 GitHub

---

## 方法二：手动创建仓库

### 1. 在 GitHub 创建私有仓库

1. 访问 https://github.com/new
2. 填写仓库名称：`tetris-game`
3. 选择 **Private**（私有）
4. **不要**勾选 "Initialize this repository with a README"（因为我们已经有代码了）
5. 点击 "Create repository"

### 2. 添加远程仓库并推送

复制 GitHub 提供的命令，在项目根目录执行：

```bash
# 添加远程仓库（替换 YOUR_USERNAME 为你的 GitHub 用户名）
git remote add origin https://github.com/YOUR_USERNAME/tetris-game.git

# 推送代码到 main 分支
git push -u origin main
```

---

## 方法三：使用 SSH（推荐用于频繁推送）

### 1. 生成 SSH 密钥

```bash
ssh-keygen -t ed25519 -C "your_email@example.com"
```

按回车使用默认路径，可以设置密码或留空。

### 2. 添加 SSH 密钥到 GitHub

1. 复制公钥：
```bash
cat ~/.ssh/id_ed25519.pub
```

2. 访问 https://github.com/settings/keys
3. 点击 "New SSH key"
4. 粘贴公钥内容
5. 点击 "Add SSH key"

### 3. 使用 SSH URL 推送

```bash
# 添加远程仓库（使用 SSH URL）
git remote add origin git@github.com:YOUR_USERNAME/tetris-game.git

# 推送代码
git push -u origin main
```

---

## 常用 Git 命令

### 提交代码

```bash
# 查看状态
git status

# 添加所有修改
git add .

# 提交代码
git commit -m "描述你的修改"

# 推送到 GitHub
git push
```

### 查看远程仓库

```bash
# 查看远程仓库
git remote -v

# 查看远程分支
git branch -r
```

### 拉取最新代码

```bash
# 拉取并合并
git pull

# 或拉取后手动合并
git fetch
git merge origin/main
```

---

## .gitignore 配置

如果还没有 `.gitignore` 文件，创建一个：

```bash
cat > .gitignore << 'EOF'
node_modules/
dist/
.DS_Store
*.log
.env
.env.local
EOF
```

---

## 推送前检查

### 1. 检查敏感信息

确保没有提交敏感信息（API 密钥、密码等）：

```bash
# 搜索可能的敏感信息
grep -r "password\|secret\|api_key\|token" --include="*.ts" --include="*.js" --include="*.json" src/
```

### 2. 检查构建产物

确保 `node_modules/` 和 `dist/` 已被忽略：

```bash
# 检查 .gitignore
cat .gitignore
```

---

## 推送后的操作

### 1. 验证推送成功

访问你的 GitHub 仓库：
```
https://github.com/YOUR_USERNAME/tetris-game
```

应该能看到所有代码文件。

### 2. 设置仓库描述和标签

在 GitHub 仓库页面：
1. 点击仓库右上角的 "Settings"
2. 添加描述："基于 Vue 3 + TypeScript + Canvas 的俄罗斯方块游戏"
3. 添加标签：`vue`, `typescript`, `canvas`, `tetris`, `game`

### 3. 添加 README.md

如果 README.md 还没有提交，添加并推送：

```bash
git add README.md
git commit -m "docs: 添加 README 文档"
git push
```

---

## 问题排查

### 问题 1：身份验证失败

**错误：**
```
fatal: Authentication failed
```

**解决方法：**

方法 1：使用 GitHub CLI 登录
```bash
gh auth login
```

方法 2：使用 Personal Access Token
1. 访问 https://github.com/settings/tokens
2. 点击 "Generate new token (classic)"
3. 选择权限：`repo`
4. 生成 token
5. 使用 token 作为密码

```bash
git push
# Username: YOUR_USERNAME
# Password: YOUR_TOKEN
```

### 问题 2：远程仓库已存在

**错误：**
```
fatal: remote origin already exists
```

**解决方法：**

方法 1：更新远程仓库
```bash
git remote set-url origin https://github.com/YOUR_USERNAME/tetris-game.git
```

方法 2：删除后重新添加
```bash
git remote remove origin
git remote add origin https://github.com/YOUR_USERNAME/tetris-game.git
```

### 问题 3：推送被拒绝

**错误：**
```
! [rejected] main -> main (fetch first)
error: failed to push some refs
```

**解决方法：**

方法 1：拉取后合并
```bash
git pull origin main --rebase
git push origin main
```

方法 2：强制推送（谨慎使用）
```bash
git push origin main --force
```

---

## 推荐流程

### 首次推送

```bash
# 1. 确保 .gitignore 已配置
cat .gitignore

# 2. 检查当前状态
git status

# 3. 添加所有文件（首次）
git add .

# 4. 提交
git commit -m "feat: 俄罗斯方块游戏初始版本"

# 5. 添加远程仓库
git remote add origin https://github.com/YOUR_USERNAME/tetris-game.git

# 6. 推送
git push -u origin main
```

### 后续更新

```bash
# 1. 修改代码后
git add .

# 2. 提交
git commit -m "描述修改内容"

# 3. 推送
git push
```

---

## 示例：完整推送流程

```bash
# 在项目根目录

# 1. 检查状态
git status

# 2. 确保所有文件已提交
git add .
git commit -m "feat: 添加俄罗斯方块游戏功能"

# 3. 添加远程仓库（替换 YOUR_USERNAME）
git remote add origin https://github.com/YOUR_USERNAME/tetris-game.git

# 4. 推送到 GitHub
git push -u origin main

# 5. 验证成功
# 访问 https://github.com/YOUR_USERNAME/tetris-game
```

---

## 下一步

推送成功后，您可以：

1. **协作开发**：邀请协作者到仓库
2. **Issue 跟踪**：使用 GitHub Issues 跟踪 bug 和功能请求
3. **Pull Requests**：使用 PR 进行代码审查
4. **GitHub Actions**：配置 CI/CD 自动化流程
5. **GitHub Pages**：部署游戏到 GitHub Pages

---

## 提示

- **首次推送**建议使用 GitHub CLI，更简单
- **频繁推送**建议使用 SSH，无需每次输入密码
- **私有仓库**只有你有权限访问，不要泄露仓库 URL
- **敏感信息**永远不要提交到 Git，使用环境变量或 `.env` 文件

---

需要帮助？查看 [GitHub 文档](https://docs.github.com/)
