# 俄罗斯方块游戏 - 部署指南

本文档提供了多种部署方式，将游戏部署到您的服务器 `8.134.182.97`。

---

## 📋 前置要求

### 服务器要求
- 操作系统：Linux（推荐 Ubuntu 20.04+ 或 CentOS 7+）
- 内存：至少 512MB
- 磁盘：至少 100MB 可用空间
- 端口：80 端口对外开放

### 本地工具
- SSH 客户端
- rsync（用于快速部署）

---

## 🚀 部署方式

### 方式一：使用自动化部署脚本（推荐）

这是最简单的方式，脚本会自动完成所有配置。

#### 1. 构建生产版本
```bash
cd /workspace/projects
pnpm run build
```

#### 2. 运行部署脚本
```bash
# 赋予执行权限
chmod +x deploy/deploy.sh

# 运行部署脚本
./deploy/deploy.sh 8.134.182.97 ubuntu
```

脚本会自动：
- ✅ 上传构建产物到服务器
- ✅ 配置 Nginx
- ✅ 设置正确的文件权限
- ✅ 重启 Nginx 服务

#### 3. 访问游戏
打开浏览器访问：http://8.134.182.97

---

### 方式二：手动部署（简单方式）

如果您已经有配置好的 Web 服务器，可以使用这种方式。

#### 1. 构建生产版本
```bash
pnpm run build
```

#### 2. 上传文件到服务器
```bash
# 使用 scp 上传
scp -r dist/* root@8.134.182.97:/var/www/tetris/

# 或者使用自动化脚本
chmod +x deploy/simple-deploy.sh
./deploy/simple-deploy.sh 8.134.182.97 root
```

#### 3. 配置 Web 服务器

**Nginx 配置示例：**

```nginx
server {
    listen 80;
    server_name 8.134.182.97;

    root /var/www/tetris;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }
}
```

保存配置后重启 Nginx：
```bash
sudo nginx -t  # 测试配置
sudo systemctl restart nginx
```

---

### 方式三：Docker 部署

使用 Docker 容器化部署，隔离性好，易于管理。

#### 1. 在服务器上安装 Docker

```bash
# Ubuntu/Debian
curl -fsSL https://get.docker.com -o get-docker.sh
sudo sh get-docker.sh

# CentOS
sudo yum install -y docker
sudo systemctl start docker
sudo systemctl enable docker
```

#### 2. 上传项目文件

```bash
# 将整个项目上传到服务器
scp -r . root@8.134.182.97:/opt/tetris-game/
```

#### 3. 构建并运行容器

```bash
ssh root@8.134.182.97
cd /opt/tetris-game

# 使用 Dockerfile 构建
docker build -f deploy/Dockerfile -t tetris-game .

# 运行容器
docker run -d -p 80:80 --name tetris-game tetris-game

# 或者使用 docker-compose
cd deploy
docker-compose up -d
```

#### 4. 管理容器

```bash
# 查看容器状态
docker ps

# 查看日志
docker logs tetris-game

# 停止容器
docker stop tetris-game

# 重启容器
docker restart tetris-game

# 删除容器
docker rm -f tetris-game
```

---

### 方式四：使用对象存储 + CDN（静态网站）

如果您的对象存储支持静态网站托管，可以将构建产物上传到对象存储。

#### 1. 上传到对象存储
```bash
# 使用 AWS S3 示例
aws s3 sync dist/ s3://your-bucket-name --delete

# 使用阿里云 OSS
ossutil cp dist/ oss://your-bucket/ -r -f
```

#### 2. 配置 CDN
配置 CDN 加速，绑定域名即可访问。

---

## 🔧 服务器配置

### 1. 安装 Nginx（如果没有）

**Ubuntu/Debian:**
```bash
sudo apt update
sudo apt install -y nginx
sudo systemctl start nginx
sudo systemctl enable nginx
```

**CentOS:**
```bash
sudo yum install -y nginx
sudo systemctl start nginx
sudo systemctl enable nginx
```

### 2. 配置防火墙

**Ubuntu (ufw):**
```bash
sudo ufw allow 80/tcp
sudo ufw allow 443/tcp
sudo ufw reload
```

**CentOS (firewalld):**
```bash
sudo firewall-cmd --permanent --add-service=http
sudo firewall-cmd --permanent --add-service=https
sudo firewall-cmd --reload
```

### 3. 配置 SSL 证书（可选）

使用 Let's Encrypt 免费证书：

```bash
# 安装 certbot
sudo apt install certbot python3-certbot-nginx

# 获取证书
sudo certbot --nginx -d 8.134.182.97

# 自动续期
sudo certbot renew --dry-run
```

---

## 📊 部署产物

构建产物位于 `dist/` 目录：

```
dist/
├── index.html              # 入口文件 (457 bytes)
├── vite.svg               # 图标
└── assets/
    ├── index-xxxxx.css    # 样式文件 (680 bytes)
    └── index-xxxxx.js     # JavaScript (3.05 KB)
```

总大小：约 4 KB（非常轻量！）

---

## 🧪 验证部署

### 1. 检查服务状态

```bash
# Nginx 状态
sudo systemctl status nginx

# Docker 容器状态
docker ps
```

### 2. 测试访问

```bash
# 在服务器上测试
curl -I http://localhost

# 从本地测试
curl -I http://8.134.182.97
```

### 3. 查看日志

```bash
# Nginx 日志
sudo tail -f /var/log/nginx/access.log
sudo tail -f /var/log/nginx/error.log

# Docker 日志
docker logs tetris-game
```

---

## 🔄 更新部署

### 更新步骤

```bash
# 1. 重新构建
pnpm run build

# 2. 使用部署脚本更新
./deploy/deploy.sh 8.134.182.97 root

# 3. 访问网站验证
```

### Docker 更新

```bash
# 1. 重新构建镜像
docker build -f deploy/Dockerfile -t tetris-game .

# 2. 停止并删除旧容器
docker stop tetris-game
docker rm tetris-game

# 3. 运行新容器
docker run -d -p 80:80 --name tetris-game tetris-game
```

---

## ❗ 常见问题

### 1. 无法访问网站

**检查项：**
- 防火墙是否开放 80 端口
- Nginx 是否正常运行
- 文件权限是否正确

**解决方案：**
```bash
# 检查端口监听
sudo netstat -tlnp | grep :80

# 检查 Nginx
sudo systemctl status nginx

# 检查文件权限
sudo ls -la /var/www/tetris
sudo chown -R www-data:www-data /var/www/tetris
```

### 2. 403 Forbidden 错误

**解决方案：**
```bash
# 设置正确的权限
sudo chmod -R 755 /var/www/tetris
sudo chown -R www-data:www-data /var/www/tetris
```

### 3. 502 Bad Gateway

**解决方案：**
```bash
# 重启 Nginx
sudo systemctl restart nginx

# 检查 Nginx 配置
sudo nginx -t
```

---

## 📈 性能优化

### 1. 启用 Gzip 压缩
已包含在 `deploy/nginx.conf` 中，可减小 40-60% 的传输大小。

### 2. 配置 CDN
对于高流量场景，建议使用 CDN 加速。

### 3. 浏览器缓存
静态资源已配置 1 年缓存策略。

---

## 🔐 安全建议

1. **使用 HTTPS**
   - 配置 SSL 证书
   - 强制 HTTPS 重定向

2. **限制访问**
   ```nginx
   # 限制特定 IP 访问
   allow 1.2.3.4;
   deny all;
   ```

3. **定期更新**
   ```bash
   sudo apt update && sudo apt upgrade
   ```

---

## 📞 技术支持

如遇到问题，请检查：
1. Nginx 日志：`/var/log/nginx/error.log`
2. 系统日志：`journalctl -xe`
3. 网络连通性：`ping 8.134.182.97`

---

## 📝 部署清单

- [ ] 服务器环境准备完成
- [ ] 构建生产版本成功
- [ ] 上传构建产物到服务器
- [ ] 配置 Web 服务器（Nginx）
- [ ] 配置防火墙规则
- [ ] 测试访问成功
- [ ] 配置 SSL 证书（可选）
- [ ] 设置自动更新脚本（可选）

---

**部署完成后，访问 http://8.134.182.97 即可开始游戏！** 🎮
