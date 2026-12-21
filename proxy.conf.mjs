export default {
  '/api': {
    target: 'http://localhost:8083',
    secure: false,
    changeOrigin: true,
    pathRewrite: {
      '^/api': '',
    },
    configure: (proxy) => {
      proxy.on('proxyReq', (proxyReq) => {
        // 移除瀏覽器附帶的 Origin（http://localhost:4200），避免被 Spring Security CORS Filter 擋成 403
        proxyReq.removeHeader('origin');
      });
    },
  },
};
