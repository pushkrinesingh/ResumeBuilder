import app from "./src/app.js";
import connectDB from "./src/config/db.js";
import config from "./src/config/env.js";

const startServer = async () => {
  await connectDB();

  app.listen(config.port, () => {
    console.log(`Server running on port ${config.port}`);
    console.log(`Frontend URL: ${config.frontendUrl}`);
    console.log(`Health check: http://localhost:${config.port}/health`);
  });
};

startServer();
