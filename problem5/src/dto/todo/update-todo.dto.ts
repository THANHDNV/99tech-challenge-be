import { createValidationMiddleware } from "../../helpers/validator";
import { ValidatorFunction } from "../../types/validator";

export interface UpdateTodoDto {
  title?: string;
  description?: string;
  isComplete?: boolean;
}

export const updateTodoValidator = (fn: ValidatorFunction) => {
  return createValidationMiddleware([
    fn("title").isString().optional(),
    fn("description").isString().optional(),
    fn("isComplete").isBoolean().optional(),
  ]);
};
