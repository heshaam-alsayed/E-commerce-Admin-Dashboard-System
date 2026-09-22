import { createClient } from "redis";

const redisClient = createClient({
  url: "redis://localhost:6379", // if Redis runs on your local machine
});

redisClient.connect().catch(console.error);

export default redisClient;