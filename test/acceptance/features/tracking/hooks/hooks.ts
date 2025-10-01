import { Before, AfterAll } from '@cucumber/cucumber';
import { buildApp } from '../../src/app';
import { FastifyInstance } from 'fastify';

let app: FastifyInstance;

Before(async function () {
  app = await buildApp();
});

AfterAll(async function () {
  await app.close();
});