#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
简单的HTTP服务器启动脚本
解决本地文件访问的CORS问题
"""

import http.server
import socketserver
import webbrowser
import os
import sys

# 设置端口
PORT = 8000

# 切换到项目目录
os.chdir(os.path.dirname(os.path.abspath(__file__)))

class CORSHTTPRequestHandler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        # 添加CORS头
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
        self.send_header('Access-Control-Allow-Headers', 'Content-Type')
        super().end_headers()

def start_server():
    global PORT
    try:
        with socketserver.TCPServer(("", PORT), CORSHTTPRequestHandler) as httpd:
            print(f"🚀 服务器启动成功！")
            print(f"📡 访问地址: http://localhost:{PORT}")
            print(f"📁 服务目录: {os.getcwd()}")
            print(f"🌐 正在打开浏览器...")
            print(f"⏹️  按 Ctrl+C 停止服务器")
            print("-" * 50)
            
            # 自动打开浏览器
            webbrowser.open(f'http://localhost:{PORT}')
            
            # 启动服务器
            httpd.serve_forever()
            
    except KeyboardInterrupt:
        print(f"\n🛑 服务器已停止")
        sys.exit(0)
    except OSError as e:
        if e.errno == 48:  # Address already in use
            print(f"❌ 端口 {PORT} 已被占用，尝试使用端口 {PORT + 1}")
            PORT += 1
            start_server()
        else:
            print(f"❌ 启动服务器失败: {e}")
            sys.exit(1)

if __name__ == "__main__":
    start_server()
