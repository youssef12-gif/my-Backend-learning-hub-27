import { Request, Response, NextFunction } from "express";

export const validateTreasure = (req: Request, res: Response, next: NextFunction): void => {
  // TODO: check name (string), category (string), value (number) exist and have the right types
  const {name , category , value} = req.body;
  if(!name || !category || !value){
    res.status(400).send("There is a missing field");
    return;
  }// TODO: if invalid -> 400 { message: "Invalid treasure data" }
  else if(typeof name != 'string' || typeof category != 'string' || typeof value != 'number'){
    res.status(400).send("You have entered an invalid type of an attribute");
    return;
  }
  next();
  //throw new Error("Not implemented");
};
