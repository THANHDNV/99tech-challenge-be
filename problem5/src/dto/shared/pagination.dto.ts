import { createValidationMiddleware } from "../../helpers/validator";
import { ValidatorFunction } from "../../types/validator";

export interface PaginationDto {
  page: number;
  limit: number;
}

export const createPaginationValidator = (
  fn: ValidatorFunction,
  { page, limit } = {
    page: 0,
    limit: 10,
  }
) => {
  return createValidationMiddleware([
    fn("page")
      .default(page)
      .isInt()
      .custom((value) => value >= 0)
      .toInt(),
    fn("limit")
      .default(limit)
      .isInt()
      .toInt()
      .custom((value) => value > 0),
  ]);
};
