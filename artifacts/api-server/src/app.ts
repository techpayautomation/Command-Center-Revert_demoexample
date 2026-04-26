import express, { type Express } from "express";
import cors from "cors";
import pinoHttp from "pino-http";
import { createProxyMiddleware } from "http-proxy-middleware";
import router from "./routes";
import { logger } from "./lib/logger";

const app: Express = express();

// Reverse proxies — strip iframe-blocking headers so embedded tools can load
app.use(
  "/proxy-abm",
  createProxyMiddleware({
    target: "https://abm.sprouts.ai",
    changeOrigin: true,
    secure: false,
    pathRewrite: { "^/proxy-abm": "" },
    on: {
      proxyReq: (proxyReq) => {
        proxyReq.setHeader("Origin", "https://abm.sprouts.ai");
      },
      proxyRes: (proxyRes) => {
        delete proxyRes.headers["x-frame-options"];
        delete proxyRes.headers["content-security-policy"];
        delete proxyRes.headers["x-content-type-options"];
      },
    },
  }) as unknown as express.RequestHandler,
);

app.use(
  "/proxy-gtm",
  createProxyMiddleware({
    target: "https://gtm.sprouts.ai",
    changeOrigin: true,
    secure: false,
    pathRewrite: { "^/proxy-gtm": "" },
    on: {
      proxyReq: (proxyReq) => {
        proxyReq.setHeader("Origin", "https://gtm.sprouts.ai");
      },
      proxyRes: (proxyRes) => {
        delete proxyRes.headers["x-frame-options"];
        delete proxyRes.headers["content-security-policy"];
        delete proxyRes.headers["x-content-type-options"];
      },
    },
  }) as unknown as express.RequestHandler,
);

app.use(
  pinoHttp({
    logger,
    serializers: {
      req(req) {
        return {
          id: req.id,
          method: req.method,
          url: req.url?.split("?")[0],
        };
      },
      res(res) {
        return {
          statusCode: res.statusCode,
        };
      },
    },
  }),
);
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api", router);

export default app;
