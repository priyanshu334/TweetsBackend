import express from "express";
import { prisma } from "@/db/prisma";
import { logger } from "./utils/logger";
import { ErrorMiddleware } from "./middlewares/error.middleware";

export const app = express();

app.use(express.json());

app.use((req,_res,next)=>{
    logger.info({method:req.method,url:req.url},"Incomming request")
    next()
})

app.get("/health", async (_req, res) => {
  await prisma.$queryRaw`SELECT 1`;
  res.status(200).json({ status: "ok", db: "connected" });
});


app.use(ErrorMiddleware)