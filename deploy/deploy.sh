#!/bin/bash

# 俄罗斯方块游戏部署脚本
# 使用方法: ./deploy.sh [服务器IP] [用户名]
# 示例: ./deploy.sh 8.134.182.97 root

set -e

# 配置变量
SERVER_IP=${1:-"8.134.182.97"}
SERVER_USER=${2:-"root"}
SERVER_PORT=${3:-"22"}
DIST_DIR="./dist"
REMOTE_DIR="/var/www/tetris"
NGINX_CONF_FILE="/etc/nginx/sites-available/tetris"

# 颜色输出
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

echo -e "${GREEN}========================================${NC}"
echo -e "${GREEN}  俄罗斯方块游戏 - 部署脚本${NC}"
echo -e "${GREEN}========================================${NC}"
echo ""

# 检查本地 dist 目录
if [ ! -d "$DIST_DIR" ]; then
    echo -e "${RED}错误: 未找到构建产物目录 $DIST_DIR${NC}"
    echo -e "${YELLOW}请先运行: pnpm run build${NC}"
    exit 1
fi

echo -e "${GREEN}1. 检查本地构建产物...${NC}"
echo -e "${YELLOW}✓ 找到构建目录: $DIST_DIR${NC}"
echo ""

# 提示用户
echo -e "${YELLOW}即将部署到:${NC}"
echo -e "  服务器: ${SERVER_USER}@${SERVER_IP}:${SERVER_PORT}"
echo -e "  目标目录: ${REMOTE_DIR}"
echo ""
read -p "确认部署? (y/n): " -n 1 -r
echo ""
if [[ ! $REPLY =~ ^[Yy]$ ]]; then
    echo -e "${RED}取消部署${NC}"
    exit 1
fi

echo ""
echo -e "${GREEN}2. 连接服务器并创建目录...${NC}"
ssh -p ${SERVER_PORT} ${SERVER_USER}@${SERVER_IP} << 'ENDSSH'
    # 创建目录
    sudo mkdir -p /var/www/tetris

    # 备份现有文件（如果存在）
    if [ -d "/var/www/tetris.old" ]; then
        sudo rm -rf /var/www/tetris.old
    fi
    if [ -d "/var/www/tetris" ] && [ "$(ls -A /var/www/tetris)" ]; then
        sudo cp -r /var/www/tetris /var/www/tetris.old
        echo "已备份旧版本"
    fi

    # 设置权限
    sudo chown -R $USER:$USER /var/www/tetris
ENDSSH

echo ""
echo -e "${GREEN}3. 上传构建产物...${NC}"
rsync -avz --delete \
    -e "ssh -p ${SERVER_PORT}" \
    ${DIST_DIR}/ \
    ${SERVER_USER}@${SERVER_IP}:${REMOTE_DIR}/

echo ""
echo -e "${GREEN}4. 配置 Nginx...${NC}"
# 上传 nginx 配置
scp -P ${SERVER_PORT} deploy/nginx.conf ${SERVER_USER}@${SERVER_IP}:/tmp/nginx-tetris.conf

ssh -p ${SERVER_PORT} ${SERVER_USER}@${SERVER_IP} << 'ENDSSH'
    # 复制 nginx 配置
    sudo cp /tmp/nginx-tetris.conf ${NGINX_CONF_FILE}

    # 创建符号链接
    sudo ln -sf ${NGINX_CONF_FILE} /etc/nginx/sites-enabled/tetris

    # 测试 nginx 配置
    sudo nginx -t

    # 重启 nginx
    sudo systemctl restart nginx
    echo "Nginx 配置已更新并重启"
ENDSSH

echo ""
echo -e "${GREEN}========================================${NC}"
echo -e "${GREEN}✓ 部署完成！${NC}"
echo -e "${GREEN}========================================${NC}"
echo ""
echo -e "游戏已部署到: ${YELLOW}http://${SERVER_IP}${NC}"
echo ""
echo -e "${YELLOW}如果无法访问，请检查:${NC}"
echo -e "  1. 服务器防火墙是否开放 80 端口"
echo -e "  2. Nginx 是否正常运行: sudo systemctl status nginx"
echo -e "  3. 查看 Nginx 日志: sudo tail -f /var/log/nginx/error.log"
echo ""
