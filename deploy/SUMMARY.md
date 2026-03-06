# 📦 部署摘要

## 项目信息

- **项目名称**: 俄罗斯方块游戏 (Tetris Game)
- **技术栈**: Vue 3 + TypeScript + Vite
- **构建产物大小**: ~4 KB
- **服务器**: 8.134.182.97

---

## 📁 文件结构

```
deploy/
├── Dockerfile              # Docker 镜像构建文件
├── nginx.conf              # Nginx 配置文件
├── docker-compose.yml      # Docker Compose 配置
├── deploy.sh               # 自动化部署脚本（推荐）
├── simple-deploy.sh        # 简单部署脚本
├── verify.sh               # 部署验证脚本
├── README.md               # 快速部署指南
└── SUMMARY.md              # 本文件

dist/                       # 构建产物（运行 `pnpm run build` 生成）
├── index.html
└── assets/
    ├── index-*.css
    └── index-*.js
```

---

## 🎯 部署方式对比

| 方式 | 难度 | 适合场景 | 优点 | 缺点 |
|------|------|---------|------|------|
| 自动化脚本 | ⭐️ | 快速部署 | 一键完成，自动配置 Nginx | 需要 SSH 权限 |
| 简单部署 | ⭐️ | 已有 Web 服务器 | 简单直接 | 需手动配置 Web 服务器 |
| Docker | ⭐️⭐️ | 容器化环境 | 隔离性好，易于管理 | 需要 Docker 环境 |
| 对象存储+CDN | ⭐️⭐️ | 高流量场景 | 性能好，无需服务器 | 需要 CDN 账户 |

---

## 🚀 快速开始

### 推荐：自动化部署

```bash
# 1. 构建
pnpm run build

# 2. 部署
./deploy/deploy.sh 8.134.182.97 root

# 3. 验证
./deploy/verify.sh
```

---

## 📋 部署检查清单

### 前置检查
- [ ] 服务器可访问：`ssh root@8.134.182.97`
- [ ] 80 端口开放：检查防火墙配置
- [ ] 有 root 或 sudo 权限

### 构建检查
- [ ] 构建成功：`pnpm run build`
- [ ] 产物生成：检查 `dist/` 目录
- [ ] 文件完整性：包含 index.html 和 assets/

### 部署检查
- [ ] 文件上传成功
- [ ] Nginx 配置正确
- [ ] Nginx 重启成功
- [ ] 防火墙规则已配置

### 验证检查
- [ ] HTTP 响应 200
- [ ] 页面内容正常
- [ ] 游戏可正常游玩

---

## 🔧 常用命令

### 本地操作

```bash
# 构建项目
pnpm run build

# 运行部署脚本
./deploy/deploy.sh 8.134.182.97 root

# 验证部署
./deploy/verify.sh
```

### 服务器操作

```bash
# 检查 Nginx 状态
sudo systemctl status nginx

# 查看 Nginx 日志
sudo tail -f /var/log/nginx/access.log
sudo tail -f /var/log/nginx/error.log

# 测试 Nginx 配置
sudo nginx -t

# 重启 Nginx
sudo systemctl restart nginx

# 查看 Web 服务器目录
ls -la /var/www/tetris
```

### Docker 操作

```bash
# 查看容器状态
docker ps

# 查看容器日志
docker logs tetris-game

# 重启容器
docker restart tetris-game

# 停止并删除容器
docker stop tetris-game
docker rm tetris-game
```

---

## 📊 部署信息

- **访问地址**: http://8.134.182.97
- **部署目录**: /var/www/tetris
- **Web 服务器**: Nginx
- **端口**: 80
- **SSL**: 未配置（可选）

---

## 🔄 更新流程

```bash
# 1. 更新代码（如果有）
# 2. 重新构建
pnpm run build

# 3. 重新部署
./deploy/deploy.sh 8.134.182.97 root

# 4. 验证
./deploy/verify.sh
```

---

## ❗ 故障排查

### 问题：无法访问网站

**检查：**
```bash
# 1. 测试服务器连通性
ping 8.134.182.97

# 2. 检查端口开放
telnet 8.134.182.97 80

# 3. 查看防火墙
sudo ufw status  # Ubuntu
sudo firewall-cmd --list-all  # CentOS

# 4. 检查 Nginx
sudo systemctl status nginx
```

### 问题：404 错误

**检查：**
```bash
# 1. 检查文件是否存在
ls -la /var/www/tetris

# 2. 检查 Nginx 配置
sudo nginx -T | grep root

# 3. 查看错误日志
sudo tail -f /var/log/nginx/error.log
```

### 问题：403 Forbidden

**解决：**
```bash
# 设置正确权限
sudo chmod -R 755 /var/www/tetris
sudo chown -R www-data:www-data /var/www/tetris
```

---

## 📚 参考文档

- [详细部署指南](../DEPLOYMENT.md)
- [快速部署指南](README.md)
- [Nginx 官方文档](https://nginx.org/en/docs/)
- [Docker 官方文档](https://docs.docker.com/)

---

## 📞 支持

如需帮助，请：
1. 查看详细文档：[DEPLOYMENT.md](../DEPLOYMENT.md)
2. 检查日志文件
3. 联系系统管理员

---

**祝您部署顺利！** 🎉
