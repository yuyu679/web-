const http = require('http');
const fs = require('fs');
const path = require('path');
const url = require('url');

const PORT = 8000;

// MIME类型映射
const mimeTypes = {
  '.html': 'text/html',
  '.css': 'text/css',
  '.js': 'text/javascript',
  '.json': 'application/json',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.mp4': 'video/mp4'
};

// 创建HTTP服务器
const server = http.createServer((req, res) => {
  // 解析URL
  const parsedUrl = url.parse(req.url);
  let pathname = parsedUrl.pathname;
  
  // 默认页面
  if (pathname === '/') {
    pathname = '/index.html';
  }
  
  // 构建文件路径
  const safeBase = __dirname;
  const resolvedPath = path.normalize(path.join(safeBase, pathname));
  
  // 防止目录遍历
  if (!resolvedPath.startsWith(safeBase)) {
    res.writeHead(403, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end('<h1>403 - 禁止访问</h1>');
    return;
  }
  
  const filePath = resolvedPath;
  
  // 检查文件是否存在
  fs.access(filePath, fs.constants.F_OK, (err) => {
    if (err) {
      // 文件不存在，返回404
      res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
      res.end(`
        <!DOCTYPE html>
        <html>
        <head>
          <title>404 - 页面未找到</title>
          <style>
            body { font-family: Arial, sans-serif; text-align: center; padding: 50px; }
            h1 { color: #e74c3c; }
          </style>
        </head>
        <body>
          <h1>404 - 页面未找到</h1>
          <p>请求的页面不存在: ${pathname}</p>
          <a href="/">返回首页</a>
        </body>
        </html>
      `);
      return;
    }
    
    // 获取文件扩展名
    const ext = path.extname(filePath).toLowerCase();
    const contentType = mimeTypes[ext] || 'application/octet-stream';
    
    // 读取文件
    fs.readFile(filePath, (err, data) => {
      if (err) {
        res.writeHead(500, { 'Content-Type': 'text/html; charset=utf-8' });
        res.end(`
          <!DOCTYPE html>
          <html>
          <head>
            <title>500 - 服务器错误</title>
            <style>
              body { font-family: Arial, sans-serif; text-align: center; padding: 50px; }
              h1 { color: #e74c3c; }
            </style>
          </head>
          <body>
            <h1>500 - 服务器错误</h1>
            <p>读取文件时发生错误</p>
            <a href="/">返回首页</a>
          </body>
          </html>
        `);
        return;
      }
      
      // 设置CORS头
      res.setHeader('Access-Control-Allow-Origin', '*');
      res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
      res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
      
      // 设置内容类型
      res.setHeader('Content-Type', contentType + '; charset=utf-8');
      
      // 发送文件内容
      res.end(data);
    });
  });
});

// 启动服务器
server.listen(PORT, () => {
  console.log('🚀 旅游网站服务器启动成功！');
  console.log(`📡 访问地址: http://localhost:${PORT}`);
  console.log(`📁 服务目录: ${__dirname}`);
  console.log('🌐 正在打开浏览器...');
  console.log('⏹️  按 Ctrl+C 停止服务器');
  console.log('-'.repeat(50));
  
  // 自动打开浏览器
  const { exec } = require('child_process');
  const start = process.platform === 'darwin' ? 'open' : 
                process.platform === 'win32' ? 'start' : 'xdg-open';
  exec(`${start} http://localhost:${PORT}`);
});

// 优雅关闭
process.on('SIGINT', () => {
  console.log('\n🛑 服务器已停止');
  process.exit(0);
});

// 错误处理
server.on('error', (err) => {
  if (err.code === 'EADDRINUSE') {
    console.log(`❌ 端口 ${PORT} 已被占用，尝试使用端口 ${PORT + 1}`);
    server.listen(PORT + 1);
  } else {
    console.error('❌ 服务器启动失败:', err.message);
    process.exit(1);
  }
});
