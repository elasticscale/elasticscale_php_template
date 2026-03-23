const express = require("express");
const mongoose = require("mongoose");
const { createClient } = require("redis");
const { S3Client, HeadBucketCommand } = require("@aws-sdk/client-s3");
const config = require("./config");

const app = express();
app.use(express.json());

let mongoConnected = false;
let redisConnected = false;

const redisClient = createClient({
  socket: {
    host: config.redisHost,
    port: config.redisPort
  }
});

redisClient.on("error", (error) => {
  console.error("Redis error:", error.message);
  redisConnected = false;
});

const s3Client = new S3Client({
  region: config.aws.region,
  endpoint: config.aws.endpoint,
  forcePathStyle: true,
  credentials: {
    accessKeyId: config.aws.accessKeyId,
    secretAccessKey: config.aws.secretAccessKey
  }
});

app.get("/healthcheck", (_req, res) => {
  res.status(200).json({ ok: true, service: config.appName, env: config.env });
});

app.get("/status", async (_req, res) => {
  let s3Reachable = false;
  try {
    await s3Client.send(new HeadBucketCommand({ Bucket: config.aws.bucket }));
    s3Reachable = true;
  } catch (_error) {
    s3Reachable = false;
  }

  res.json({
    mongo: mongoConnected,
    redis: redisConnected,
    localstackS3: s3Reachable
  });
});

async function boot() {
  await mongoose.connect(config.mongoUri);
  mongoConnected = true;

  await redisClient.connect();
  redisConnected = true;

  app.listen(config.port, () => {
    console.log(`${config.appName} listening on ${config.port}`);
  });
}

boot().catch((error) => {
  console.error("Failed to boot app:", error);
  process.exit(1);
});
