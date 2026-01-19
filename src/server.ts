import "dotenv/config"
import { app } from "./app"
import { logger } from "./utils/logger"

const server = app.listen(3000,()=>{
    console.log("hello chahcha")
})

process.on("SIGTERM", () => {
  logger.info("SIGTERM received. Shutting down...");
  server.close(() => {
    process.exit(0);
  });
});