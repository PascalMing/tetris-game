#!/bin/bash

# 部署验证脚本

SERVER_IP="8.134.182.97"
EXPECTED_STATUS="200"

echo "=========================================="
echo "  俄罗斯方块游戏 - 部署验证"
echo "=========================================="
echo ""

echo "1. 检查 HTTP 响应..."
HTTP_CODE=$(curl -s -o /dev/null -w "%{http_code}" http://${SERVER_IP} || echo "000")

if [ "$HTTP_CODE" = "$EXPECTED_STATUS" ]; then
    echo "✓ HTTP 状态码: $HTTP_CODE (正常)"
else
    echo "✗ HTTP 状态码: $HTTP_CODE (异常)"
    echo ""
    echo "请检查："
    echo "  1. 服务器是否可访问"
    echo "  2. Web 服务是否正常运行"
    echo "  3. 防火墙配置是否正确"
    exit 1
fi

echo ""
echo "2. 检查响应时间..."
RESPONSE_TIME=$(curl -s -o /dev/null -w "%{time_total}" http://${SERVER_IP})
echo "✓ 响应时间: ${RESPONSE_TIME}s"

echo ""
echo "3. 检查页面内容..."
PAGE_CONTENT=$(curl -s http://${SERVER_IP})
if echo "$PAGE_CONTENT" | grep -q "俄罗斯方块"; then
    echo "✓ 页面内容正常"
else
    echo "✗ 页面内容异常"
    exit 1
fi

echo ""
echo "=========================================="
echo "✓ 部署验证通过！"
echo "=========================================="
echo ""
echo "游戏访问地址: http://${SERVER_IP}"
echo ""
