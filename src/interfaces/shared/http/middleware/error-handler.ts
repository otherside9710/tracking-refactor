import { FastifyError, FastifyReply, FastifyRequest } from 'fastify';
import {
  DomainError,
  NotFoundError,
  ValidationError,
} from '@shared/domain/errors/DomainError';

export async function errorHandler(
  error: FastifyError,
  request: FastifyRequest,
  reply: FastifyReply,
) {
  request.log.error(error);

  if (error.validation) {
    return reply.status(400).send({
      error: 'Validation Error',
      message: error.message,
      validation: error.validation,
    });
  }

  if (error instanceof DomainError) {
    switch (true) {
      case error instanceof NotFoundError:
        return reply.status(404).send({
          statusCode: 404,
          error: 'Not Found',
          message: error.message,
        });

      case error instanceof ValidationError:
        return reply.status(400).send({
          statusCode: 400,
          error: 'Bad Request',
          message: error.message,
        });

      default:
        return reply.status(400).send({
          statusCode: 400,
          error: 'Bad Request',
          message: error.message,
        });
    }
  }

  // Default error
  return reply.status(500).send({
    statusCode: 500,
    error: 'Internal Server Error',
    message: 'An internal server error occurred',
  });
}
