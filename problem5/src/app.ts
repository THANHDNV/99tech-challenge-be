import express, { json } from "express";
import cors from "cors";
import dotenv from "dotenv";
import { initDatabase } from "./config/typeorm";
import { routes } from "./routes";

export const startApp = async () => {
  dotenv.config();

  const app = express();
  const port = process.env.PORT || 3000;

  await initDatabase();

  app.use(json());
  app.use(cors());

  app.get("/", (req, res) => {
    res.send("Express + TypeScript Server");
  });

  app.use("/api", routes);

  app.listen(port, () => {
    console.log(`[server]: Server is running at http://localhost:${port}`);
  });
};
