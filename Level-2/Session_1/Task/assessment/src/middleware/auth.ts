import { Request, Response, NextFunction } from "express";
import { verifyToken } from "../utils/token";

export const authMiddleware = (req: Request, res: Response, next: NextFunction): void => {
  // TODO: read "Authorization: Bearer <token>" header
  const authorizationHeader = req.header("authorization");
  // TODO: no header -> 401 { message: "No token provided" }
  if(!authorizationHeader){
    res.status(401).json({message: "No token provided"})
    return;
  }

  const token = authorizationHeader.split('')[1];
  try{
  // TODO: verify the token; invalid/expired -> 401
   const decoded = verifyToken(token);
  // TODO: attach decoded  payload to req.user, then next()
   req.user = decoded;

   next();
  }catch(err){
     res.status(401).json({message: "invalid/expired"});
     return;
  }
  //throw new Error("Not implemented");
};

// BONUS
export const requireRole = (role: string) => {
  return (req: Request, res: Response, next: NextFunction): void => {
    // TODO: if req.user.role !== role -> 403 { message: "Forbidden" }
    const userRole = req.user?.role;
    if(userRole != role){
       res.status(403).json({message: "Forbidden"});
       return;
    }
    // TODO: otherwise next()
    next();

    //throw new Error("Not implemented");
  };
};
