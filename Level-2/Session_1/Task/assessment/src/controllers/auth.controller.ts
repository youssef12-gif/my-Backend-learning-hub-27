import { Request, Response } from "express";
import bcrypt from 'bcrypt'
import { User } from "../models/user.model";
import { error } from "console";
import { generateToken } from "../utils/token";
import { TokenPayload } from "../utils/token";

export const register = async (req: Request, res: Response): Promise<Response> => {
  // TODO: read name, email, password from req.body
  const {name , email , password} = req.body
  // TODO: missing fields -> 400
  if(!name || !email || !password){
    res.status(400).send("There is missing field")
  }
  try{
  // TODO: email already exists -> 400
  const email_Exist = await User.findOne({email:email})

  if(email_Exist){
    throw error('Email already exist')
  }
  // TODO: hash password with bcrypt (10 rounds)
   const hashedPassword = await bcrypt.hash(password , 10)

  // TODO: User.create(...)
   await User.create({
    name:name , 
    email:email,
    password:hashedPassword,
   })
  // TODO: 201 { message: "User registered successfully" }
  return res.status(201).json({
    msg: "User registered successfully",
  })
  // TODO: wrap in try/catch -> 500
  }catch(err){
    return res.status(400).json({msg: "Error in register function: " , error: err})
  }
  // throw new Error("Not implemented");
};

export const login = async (req: Request, res: Response): Promise<Response> => {
  // TODO: read email, password from req.body
  const {email , password} = req.body 
  try{
     // TODO: find user by email; not found -> 401 "Invalid credentials"
    const user = await User.findOne({email:email})
     if(!user){
      return res.status(401).send("Invalid credentials")
    }
  // TODO: bcrypt.compare; mismatch -> 401 "Invalid credentials"
   const compare = await bcrypt.compare(password , user.password)
   if(!compare){
     return res.status(401).send("Invalid credentials")
   }
  // TODO: generateToken({ id, email, role })
   const token_payload:TokenPayload = {id: user.id , email:email , role:user.role} 
   const token:string = generateToken(token_payload)
  // TODO: 200 { token }
  return res.status(200).json({
    msg:"user loged in successfully" , 
    data:token
  })

  }catch(err){
  // TODO: wrap in try/catch -> 500
   return res.status(500).json({
    msg: "Error in login function" , 
    error : err
   })
  }
  // throw new Error("Not implemented");
};
