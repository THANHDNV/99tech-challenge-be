import { NextFunction, Request, Response } from "express";
import { ValidationChain, validationResult } from "express-validator";

export const createValidationMiddleware = (chain: ValidationChain[]) => {
  return (req: Request, res: Response, next: NextFunction) => {
    Promise.all(chain.map((validation) => validation.run(req)))
      .then(() => {
        const errors = validationResult(req);

        if (errors.isEmpty()) {
          return next();
        }

        return res.status(422).json({ errors: errors.array() });
      })
      .catch((error) => {
        console.error(error);
        return res.status(500).json({ message: "Internal server error" });
      });
  };
};
