import {
  FastifyInstance,
  FastifyReply,
  FastifyRequest,
  RouteHandlerMethod,
} from 'fastify';
import { ListUnitsByStatus } from '@tracking/application/use-cases/ListUnitsByStatus';
import { ValidationError } from '@shared/domain/errors/DomainError';
import { isValidationError } from '@shared/domain/errors/ValidationError';
import { listUnitsByStatusSchema } from '@interfaces/tracking/http/schemas/tracking.schema';
import { IController } from '@interfaces/shared/http/controllers/IController';

/**
 * Controlador para listar unidades por estado.
 * Maneja la ruta GET /api/v1/shipments con paginación.
 */
export class ListUnitsByStatusController implements IController {
  constructor(private readonly listUnitsUseCase: ListUnitsByStatus) {}

  /**
   * Registra las rutas del controlador en la aplicación Fastify.
   * @param app - Instancia de Fastify
   */
  public register(app: FastifyInstance): void {
    app.get(
      '/api/v1/shipments',
      {
        schema: listUnitsByStatusSchema,
      },
      this.handle.bind(this) as RouteHandlerMethod,
    );
  }

  /**
   * Maneja las peticiones GET a /api/v1/shipments.
   * @param req - Request de Fastify con query params
   * @param reply - Reply de Fastify
   * @returns Promise con la respuesta paginada
   */
  private async handle(
    req: FastifyRequest<{
      Querystring: { status: string; page?: number; itemsPerPage?: number };
    }>,
    reply: FastifyReply,
  ): Promise<FastifyReply> {
    try {
      const { status, page = 1, itemsPerPage = 10 } = req.query;
      const result = await this.listUnitsUseCase.execute(
        status,
        page,
        itemsPerPage,
      );
      return reply.code(200).send(result);
    } catch (err: any) {
      if (isValidationError(err) && err.validation) {
        throw new ValidationError(err.message);
      }
      throw err;
    }
  }
}
