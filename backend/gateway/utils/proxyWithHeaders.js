import proxy from "express-http-proxy";

export const proxyWithUser = (serviceUrl, options = {}) => {
  const targetHost = new URL(serviceUrl).host;

  return proxy(serviceUrl, {
    ...options,
    proxyReqOptDecorator: (proxyReqOpts, srcReq) => {
      proxyReqOpts.headers["host"] = targetHost;

      if (srcReq.user) {
        if (srcReq.user.userId) {
          proxyReqOpts.headers["x-user-id"] = srcReq.user.userId;
        }
        if (srcReq.user.email) {
          proxyReqOpts.headers["x-user-email"] = srcReq.user.email;
        }
        if (srcReq.user.avatar) {
          proxyReqOpts.headers["x-user-avatar"] = srcReq.user.avatar;
        }
      }

      return proxyReqOpts;
    }
  });
};
