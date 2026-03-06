#!/bin/bash

# 简单部署脚本 - 适合快速部署
# 使用方法: ./simple-deploy.sh [服务器IP] [用户名]

SERVER_IP=${1:-"8.134.182.97"}
SERVER_USER=${2:-"root"}
REMOTE_DIR="/var/www/tetris"

echo "========================================"
echo "  俄罗斯方块游戏 - 简单部署脚本"
echo "========================================"
echo ""

echo "部署目标: ${SERVER_USER}@${SERVER_IP}:${REMOTE_DIR}"
echo ""

# 上传构建产物
echo "正在上传构建产物..."
scp -r dist/* ${SERVER_USER}@${SERVER_IP}:${REMOTE_DIR}/

echo ""
echo "✓ 文件上传完成！"
echo ""
echo "游戏已部署到: http://${SERVER_IP}"
echo ""
echo "注意: 请确保已在服务器上配置好 Web 服务器（如 nginx 或 apache）"
echo "并将根目录指向: ${REMOTE_DIR}"
echo ""
