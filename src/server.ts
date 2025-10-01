import { buildApp } from './app';

async function start() {
  try {
    const app = await buildApp();
    const port = process.env.PORT ? Number(process.env.PORT) : 3000;

    await app.listen({ port, host: '0.0.0.0' });
    app.log.info(`Server listening on ${port}`);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}

start();
