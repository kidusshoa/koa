import { createClient } from 'redis';
import dotenv from 'dotenv';

dotenv.config();

const url = process.env.REDIS_URL || 'redis://127.0.0.1:6379';
const client = createClient({ url });

client.on('error', err => console.error('Redis Client Error', err));

await client.connect();

export default client;
