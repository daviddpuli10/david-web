import { createClient } from "redis";

const createRedisClient = () => {
  const client = createClient({
    url: "redis://redis:6379",
  });

  client.on("error", (err) => {
    console.error("Redis Client Error:", err);
  });

  // Connect the client
  void client.connect();

  return client;
};

const globalForRedis = globalThis as unknown as {
  redis: ReturnType<typeof createRedisClient> | undefined;
};

export const redis = globalForRedis.redis ?? createRedisClient();

if (process.env.NODE_ENV !== "production") {
  globalForRedis.redis = redis;
}

export type RedisClient = ReturnType<typeof createRedisClient>;
