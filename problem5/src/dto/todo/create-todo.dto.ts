import { createValidationMiddleware } from "../../helpers/validator";
import { ValidatorFunction } from "../../types/validator";

export interface CreateTodoDto {
  title: string;
  description: string;
}

export const createTodoValidator = (fn: ValidatorFunction) => {
  return createValidationMiddleware([
    fn("title").isString().notEmpty(),
    fn("description").isString().notEmpty(),
  ]);
};
