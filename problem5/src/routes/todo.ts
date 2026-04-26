import { Router } from "express";
import {
  createPaginationValidator,
  PaginationDto,
} from "../dto/shared/pagination.dto";
import { body, param, query } from "express-validator";
import { dataSource } from "../config/typeorm";
import { TodoModel } from "../models/todo";
import { createTodoValidator } from "../dto/todo/create-todo.dto";
import { createValidationMiddleware } from "../helpers/validator";
import { updateTodoValidator } from "../dto/todo/update-todo.dto";
import {
  createTodo,
  deleteTodo,
  getTodo,
  getTodos,
  updateTodo,
} from "../services/todo";
import { get } from "http";

const router = Router();

router.get("/todo", createPaginationValidator(query), async (req, res) => {
  const todos = await getTodos(req.query as unknown as PaginationDto);

  res.json(todos);
});

router.get(
  "/todo/:id",
  createValidationMiddleware([param("id").isString().isUUID()]),
  async (req, res) => {
    const todo = await getTodo(req.params.id);

    if (!todo) {
      res.status(404).json({ message: "Todo not found" });
      return;
    }

    res.json(todo);
  }
);

router.post("/todo", createTodoValidator(body), async (req, res) => {
  const todo = await createTodo(req.body);

  res.status(201).json(todo);
});

router.put(
  "/todo/:id",
  createValidationMiddleware([param("id").isString().isUUID()]),
  updateTodoValidator(body),
  async (req, res) => {
    const todo = await updateTodo(req.params.id, req.body);

    if (!todo) {
      res.status(404).json({ message: "Todo not found" });
      return;
    }

    await dataSource.getRepository(TodoModel).save(todo);

    res.json(todo);
  }
);

router.delete(
  "/todo/:id",
  createValidationMiddleware([param("id").isString().isUUID()]),
  async (req, res) => {
    await deleteTodo(req.params.id);

    res.status(204).end();
  }
);

export default router;
