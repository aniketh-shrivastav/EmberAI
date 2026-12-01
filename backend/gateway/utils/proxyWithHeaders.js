import { createProxyMiddleware, fixRequestBody } from "http-proxy-middleware";

export const proxyWithUser = (serviceUrl) => {
  return createProxyMiddleware({
    target: serviceUrl,
    changeOrigin: true,
    on: {
      proxyReq: (proxyReq, req) => {
        if (req.user) {
          if (req.user.userId) {
            proxyReq.setHeader("x-user-id", req.user.userId);
          }
          if (req.user.email) {
            proxyReq.setHeader("x-user-email", req.user.email);
          }
          if (req.user.avatar) {
            proxyReq.setHeader("x-user-avatar", req.user.avatar);
          }
        }
        fixRequestBody(proxyReq, req);
      }
    }
  });
};
