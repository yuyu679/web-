@echo off
echo 正在启动旅游网站本地服务器...
echo.

REM 检查Python是否安装
python --version >nul 2>&1
if %errorlevel% neq 0 (
    echo 错误: 未找到Python，请先安装Python
    echo 下载地址: https://www.python.org/downloads/
    echo.
    echo 或者使用其他方法：
    echo 1. 使用Live Server扩展（VS Code）
    echo 2. 使用其他HTTP服务器
    echo 3. 直接双击HTML文件（可能有CORS限制）
    pause
    exit /b 1
)

REM 启动服务器
python start_server.py

pause
