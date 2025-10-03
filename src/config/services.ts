import { registerAs } from '@nestjs/config';

// all third-party services' configurations to go here
export default registerAs('services', () => ({
  export_data_host: process.env.EXPORT_DATA_HOST || 'localhost',
  export_data_db: process.env.EXPORT_DATA_DB || 'PABRIK_TESTING',
  rabbitmq_host: process.env.RABBITMQ_HOST || 'localhost',
  rabbitmq_user: process.env.RABBITMQ_USER || 'localhost',
  rabbitmq_password: process.env.RABBITMQ_PASSWORD || 'localhost',
  rabbitmq_queue_name: process.env.RABBITMQ_QUEUE_NAME || 'localhost',
}));
