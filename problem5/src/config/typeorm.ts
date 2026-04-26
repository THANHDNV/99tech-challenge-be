import { DataSource } from "typeorm";
import { TodoModel } from "../models/todo";
import path from "path";

const entities = [TodoModel];

export const dataSource = new DataSource({
  type: "sqlite",
  database: process.env.DB_PATH || "./data/db.sqlite",
  entities,
  migrations: [path.join(__dirname, "../migrations/*.ts")],
});

export const initDatabase = async () => {
  await dataSource.initialize();
};
