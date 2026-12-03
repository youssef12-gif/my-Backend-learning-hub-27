import { Request, Response } from "express";
import { Treasure } from "../models/treasure.model";
export const getAllTreasures = async (req: Request, res: Response): Promise<Response> => {
  // TODO: read optional req.query.category
  const{category} = req.query
  try{
  // TODO: build filter; Treasure.find(filter)
  const requiredTreasures = await Treasure.find({category:category})
  // TODO: 200 { message, treasures }
  if(!requiredTreasures){
    throw new Error("No treasures found with that category");
  }

  return res.status(200).json({
    message: "Treasures found successfully" , 
    data: requiredTreasures
  });
  }catch(err){
    return res.status(500).json({
    message: "Error in getAllTreasures function" , 
    error:err
  })
  }
  //throw new Error("Not implemented");
};

export const createTreasure = async (req: Request, res: Response): Promise<Response> => {
  // TODO: read name, category, value, description from req.body
  const {name , category , value , description} = req.body
  try{
  // TODO: Treasure.create(...)
  const newTreasure =  await Treasure.create({
    name: name , 
    category : category , 
    value: value , 
    description: description
  })
  // TODO: 201 { message, treasure }
  return res.status(201).json({
    message:"Treasure created successfully" , 
    treasure: newTreasure
  })
}catch(err){
  // TODO: wrap in try/catch -> 500
  return res.status(500).json({
    message: "Error in createTreassure function" , 
    error:err
  })
}
  //throw new Error("Not implemented");
};

// BONUS
export const getTreasureById = async (req: Request, res: Response): Promise<Response> => {
  // TODO: read req.params.id, Treasure.findById
  const id:string = String(req.params);
  // TODO: not found -> 404
   try{
  const requiredTreasure = await Treasure.findById({_id : id})
  if(!requiredTreasure){
    throw new Error("No treasures found with that category");
  }

  return res.status(200).json({
    message: "Treasure found successfully" , 
    data: requiredTreasure
  });
  }catch(err){
    return res.status(500).json({
    message: "Error in getTreasureById function" , 
    error:err
  })
  }
  // TODO: 200 { treasure }
  throw new Error("Not implemented");
};
