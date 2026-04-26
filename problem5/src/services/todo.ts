import { dataSource } from "../config/typeorm";
import { TodoModel } from "../models/todo";

export const getTodos = async ({
  page,
  limit,
}: {
  page: number;
  limit: number;
}) => {
  const todos = await dataSource.getRepository(TodoModel).find({
    skip: page * limit,
    take: limit,
    select: ["id", "title", "isComplete"],
  });

  return todos;
};

export const getTodo = async (id: string) => {
  const todo = await dataSource.getRepository(TodoModel).findOne({
    where: { id },
  });

  return todo;
};

export const createTodo = async (todo: TodoModel) => {
  await dataSource.getRepository(TodoModel).save(todo);
};

export const updateTodo = async (
  id: string,
  data: Partial<TodoModel>
): Promise<TodoModel | null> => {
  const todo = await dataSource.getRepository(TodoModel).findOne({
    where: { id },
  });

  if (!todo) {
    return null;
  }

  dataSource.getRepository(TodoModel).merge(todo, data);

  await dataSource.getRepository(TodoModel).save(todo);

  return todo;
};

export const deleteTodo = async (id: string) => {
  await dataSource.getRepository(TodoModel).delete(id);
};
