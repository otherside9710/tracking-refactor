import { FastifyInstance } from 'fastify';

export interface IController {
  register(app: FastifyInstance): void;
}