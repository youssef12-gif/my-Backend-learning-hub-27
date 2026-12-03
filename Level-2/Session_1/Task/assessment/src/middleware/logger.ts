import { time } from "console";
import { Request, Response, NextFunction } from "express";

export const logger = (req: Request, res: Response, next: NextFunction): void => {
  // TODO: console.log method, url, and ISO timestamp
  let timestamp = new Date().toISOString()
  console.log(req.method , req.url , timestamp)
  // TODO: call next()
  next();
  //throw new Error("Not implemented");
};
