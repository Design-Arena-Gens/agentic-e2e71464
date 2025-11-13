import dotenv from 'dotenv';
import createServer from './setup.js';

dotenv.config();

const port = process.env.PORT || 4000;

const start = async () => {
  const app = await createServer();
  app.listen(port, () => {
    // eslint-disable-next-line no-console
    console.log(`Server running on port ${port}`);
  });
};

start().catch((err) => {
  // eslint-disable-next-line no-console
  console.error('Failed to start server', err);
  process.exit(1);
});
