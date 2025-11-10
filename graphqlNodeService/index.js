const express = require('express');
const { createProxyMiddleware } = require('http-proxy-middleware');

const app = express();

app.use('/graphql', createProxyMiddleware({
    target: 'https://api.github.com',
    changeOrigin: true,
    onProxyReq: (proxyReq, req, res) => {
        // 移除不被允许的请求头
        proxyReq.removeHeader('x-ijt');
    }
}));

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Proxy server is running on http://localhost:${PORT}`);
}).on('error', (err) => {
    if (err.code === 'EADDRINUSE') {
        console.log(`Port ${PORT} is busy, trying with port ${PORT + 1}`);
        setTimeout(() => {
            app.listen(PORT + 1, () => {
                console.log(`Proxy server is running on http://localhost:${PORT + 1}`);
            });
        }, 1000);
    } else {
        console.error(err);
    }
});
