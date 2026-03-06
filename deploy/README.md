# 🚀 快速部署指南

将俄罗斯方块游戏快速部署到您的服务器 `8.134.182.97`

## ⚡ 一键部署（推荐）

```bash
# 1. 构建项目
pnpm run build

# 2. 运行自动化部署脚本
chmod +x deploy/deploy.sh
./deploy/deploy.sh 8.134.182.97 root
```

**就这么简单！** 访问 http://8.134.182.97 即可开始游戏。

---

## 📦 简单部署

如果您已经有 Web 服务器：

```bash
# 1. 构建
pnpm run build

# 2. 上传
chmod +x deploy/simple-deploy.sh
./deploy/simple-deploy.sh 8.134.182.97 root
```

然后在服务器上配置 Web 服务器指向 `/var/www/tetris` 目录。

---

## 🐳 Docker 部署

```bash
# 1. 上传项目到服务器
scp -r . root@8.134.182.97:/opt/tetris-game/

# 2. SSH 登录服务器
ssh root@8.134.182.97

# 3. 进入项目并部署
cd /opt/tetris-game
docker build -f deploy/Dockerfile -t tetris-game .
docker run -d -p 80:80 --name tetris-game tetris-game
```

---

## 📚 详细文档

完整的部署指南请查看：[DEPLOYMENT.md](DEPLOYMENT.md)

---

## ✅ 验证部署

```bash
# 检查服务是否正常
curl -I http://8.134.182.97

# 或在浏览器中访问
# http://8.134.182.97
```

---

## 🎮 游戏控制

- ⬆️ 方向键上：旋转方块
- ⬅️ 方向键左：向左移动
- ➡️ 方向键右：向右移动
- ⬇️ 方向键下：加速下落
- 空格键：快速下落
- P 键：暂停/继续

---

**享受游戏！** 🎉
