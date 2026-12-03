import mongoose, { Document, mongo } from "mongoose";

export interface ITreasure extends Document {
  name: string;
  category: string;
  value: number;
  description?: string;
}

// TODO: treasureSchema
const treasureSchema = new mongoose.Schema<ITreasure>({
//   name:        String, required
name: {type:String , required:true},
//   category:    String, required
category: {type:String , required:true},
//   value:       Number, required
value: {type:Number , required:true},
//   description: String, optional
description: {type:String , required:false}
})



export const Treasure = mongoose.model<ITreasure>("Treasure",  treasureSchema);
