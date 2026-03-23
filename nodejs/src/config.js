const dotenv = require("dotenv");

dotenv.config();

const required = ["MONGODB_URI", "REDIS_HOST", "REDIS_PORT"];
for (const key of required) {
  if (!process.env[key]) {
    throw new Error(`Missing required environment variable: ${key}`);
  }
}

module.exports = {
  appName: process.env.APP_NAME || "NodeTemplate",
  env: process.env.APP_ENV || "local",
  port: Number(process.env.PORT || 3000),
  mongoUri: process.env.MONGODB_URI,
  redisHost: process.env.REDIS_HOST,
  redisPort: Number(process.env.REDIS_PORT || 6379),
  aws: {
    region: process.env.AWS_DEFAULT_REGION || "us-east-1",
    endpoint: process.env.AWS_ENDPOINT_URL || "http://localstack:4566",
    bucket: process.env.AWS_BUCKET || "localbucket",
    accessKeyId: process.env.AWS_ACCESS_KEY_ID || "test",
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY || "test"
  }
};
