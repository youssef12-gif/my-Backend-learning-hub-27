import "dotenv/config";
import app from "./app";
import { connectDB } from "./config/db";

const PORT = process.env.PORT || 3000;

const startServer = async (): Promise<void> => {
  // TODO: await connectDB()
  connectDB()
  // TODO: app.listen(PORT, ...) and log the URL
  app.listen(PORT , () => {
    console.log(`running on: http://localhost:${PORT}:api-docs`)
  })
};

startServer();
