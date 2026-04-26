import { FieldMessageFactory, ValidationChain } from "express-validator";
import { ErrorMessage } from "express-validator/lib/base";

export type ValidatorFunction = (
  fields?: string | string[],
  message?: FieldMessageFactory | ErrorMessage
) => ValidationChain;
