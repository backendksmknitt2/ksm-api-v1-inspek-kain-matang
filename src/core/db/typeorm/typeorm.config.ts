import { registerAs } from '@nestjs/config';

export default registerAs('typeorm_db', () => ({
  type: 'mysql',
  host: process.env.DB_HOST || 'localhost',
  port: process.env.DB_PORT || 3306,
  username: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || 'kartikasm',
  name: process.env.DB_DATABASE || 'technical_support',
}));
