import {
  FastifyInstance,
  FastifyReply,
  FastifyRequest,
  RouteHandlerMethod,
} from 'fastify';
import { GetTrackingHistory } from '@tracking/application/use-cases/GetTrackingHistory';
import { ValidationError } from '@shared/domain/errors/DomainError';
import { isValidationError } from '@shared/domain/errors/ValidationError';
import { getTrackingHistorySchema } from '@interfaces/tracking/http/schemas/tracking.schema';
import { IController } from '@interfaces/shared/http/controllers/IController';
import { TrackingHistoryResponse } from '@tracking/application/dto/TrackingHistoryResponse';

/**
 * Controlador para obtener el historial de tracking.
 * Maneja la ruta GET /api/v1/tracking/:trackingId con paginación.
 */
export class GetTrackingHistoryController implements IController {
  constructor(private readonly historyUseCase: GetTrackingHistory) {}

  /**
   * Registra las rutas del controlador en la aplicación Fastify.
   * @param app - Instancia de Fastify
   */
  public register(app: FastifyInstance): void {
    app.get(
      '/api/v1/tracking/:trackingId',
      {
        schema: getTrackingHistorySchema,
      },
      this.handle.bind(this) as RouteHandlerMethod,
    );
  }

  /**
   * Maneja las peticiones GET a /api/v1/tracking/:trackingId.
   * @param req - Request de Fastify con parámetros y query
   * @param reply - Reply de Fastify
   * @returns Promise con la respuesta paginada
   */
  private async handle(
    req: FastifyRequest<{
      Params: { trackingId: string };
      Querystring: { page?: number; itemsPerPage?: number };
    }>,
    reply: FastifyReply,
  ): Promise<FastifyReply> {
    try {
      const { trackingId } = req.params;
      const { page = 1, itemsPerPage = 10 } = req.query;
      const res: TrackingHistoryResponse = await this.historyUseCase.execute(
        trackingId,
        page,
        itemsPerPage,
      );
      return reply.code(200).send(res);
    } catch (err: any) {
      if (isValidationError(err) && err.validation) {
        throw new ValidationError(err.message);
      }
      throw err;
    }
  }
}
