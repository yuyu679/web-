@echo off
echo 正在启动旅游网站服务器（Node.js版本）...
echo.

REM 检查Node.js是否安装
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo 错误: 未找到Node.js，请先安装Node.js
    echo 下载地址: https://nodejs.org/
    echo.
    echo 或者使用Python版本: start_server.bat
    pause
    exit /b 1
)

REM 启动服务器
node server.js

pause
