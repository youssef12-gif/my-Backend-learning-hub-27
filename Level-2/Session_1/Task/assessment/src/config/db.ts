import mongoose from "mongoose";

export const connectDB = async (): Promise<void> => {
  // TODO: read process.env.MONGO_URI
   const MONGO_URI:string = process.env.MONGO_URI as string
  // TODO: connect with mongoose, log success
  mongoose.connect(MONGO_URI)
  .then(res => console.log('connected successfully'))
  // TODO: on failure log the error and exit the process (process.exit(1))
  .catch(err => {
    console.log(`Error in connectDB: ${err}`)
    process.exit(1)
  })
  // throw new Error("Not implemented");
};
