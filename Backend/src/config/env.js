import "dotenv/config";

const requiredVars = [
  "MONGO_USERNAME",
  "MONGO_PASSWORD",
  "JWT_SECRET",
  "SESSION_SECRET",
];

for (const varName of requiredVars) {
  if (!process.env[varName]) {
    console.error(`Missing required environment variable: ${varName}`);
    console.error("See .env.example for required variables.");
    process.exit(1);
  }
}

const username = process.env.MONGO_USERNAME;
const password = encodeURIComponent(process.env.MONGO_PASSWORD);

const config = {
  port: process.env.PORT || 8000,
  mongoUri:
    process.env.MONGO_URI ||
    `mongodb+srv://${username}:${password}@cluster0.lh0xwp8.mongodb.net/ResumeBuilder?appName=Cluster0`,
  jwtSecret: process.env.JWT_SECRET,
  jwtAccessExpiry: process.env.JWT_ACCESS_EXPIRY || "15m",
  jwtRefreshExpiry: process.env.JWT_REFRESH_EXPIRY || "7d",
  sessionSecret: process.env.SESSION_SECRET,
  frontendUrl: process.env.FRONTEND_URL || "http://localhost:5173",
};

export default config;
