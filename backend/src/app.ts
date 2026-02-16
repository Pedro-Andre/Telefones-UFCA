import express from "express";
import cors from "cors";
import router from "./routes";

function createApp() {
  const app = express();

  app.use(cors());
  app.use(express.json());
  app.use("/api", router);

  return app;
}

export default createApp;
