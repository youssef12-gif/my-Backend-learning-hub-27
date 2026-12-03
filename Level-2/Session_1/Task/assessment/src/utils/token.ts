import jsonwebtoken from "jsonwebtoken";

export interface TokenPayload {
  id: string;
  email: string;
  role: string;
}

export const generateToken = (payload: TokenPayload): string => {
  // TODO: jwt.sign with process.env.JWT_SECRET, expiresIn "1h"
  const token:string = jsonwebtoken.sign(payload , process.env.JWT_SECRET as string , {expiresIn: '1h'})
  // throw new Error("Not implemented");
  if(!token){
    throw new Error("Problem in signing token");
  }
  return token;
};

export const verifyToken = (token: string): TokenPayload => {
  // TODO: jwt.verify with process.env.JWT_SECRET
  const requiredToken:TokenPayload = jsonwebtoken.verify(token , process.env.JWT_SECRET as string) as TokenPayload
  // TODO: throw if invalid/expired
  if(!requiredToken){
    throw new Error("Invalid/expired token");
  }
  return requiredToken
};
