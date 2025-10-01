import {
  FastifyInstance,
  FastifyReply,
  FastifyRequest,
  RouteHandlerMethod,
} from 'fastify';
import { RegisterCheckpoint } from '@tracking/application/use-cases/RegisterCheckpoint';
import { isValidationError } from '@shared/domain/errors/ValidationError';
import { registerCheckpointSchema } from '../../schemas/tracking.schema';
import { IController } from '@interfaces/shared/http/controllers/IController';
import { RegisterCheckpointDTO } from '@tracking/application/dto/RegisterCheckpointDTO';

export class RegisterCheckpointController implements IController {
  constructor(private readonly registerUseCase: RegisterCheckpoint) {}

  public register(app: FastifyInstance): void {
    app.post(
      '/api/v1/checkpoints',
      {
        schema: registerCheckpointSchema,
      },
      this.handle.bind(this) as RouteHandlerMethod,
    );
  }

  private async handle(
    req: FastifyRequest<{ Body: RegisterCheckpointDTO }>,
    reply: FastifyReply,
  ): Promise<FastifyReply> {
    try {
      const checkpoint = await this.registerUseCase.execute(req.body);
      return reply.code(201).send({
        data: checkpoint,
        message: 'Checkpoint registered successfully',
      });
    } catch (err: any) {
      if (isValidationError(err) && err.validation) {
        return reply.code(400).send({
          error: 'Validation Error',
          message: err.message,
          validation: err.validation,
        });
      }
      throw err;
    }
  }
}
