import { ICheckpointRepository } from '@tracking/domain/repositories/ICheckpointRepository';
import { TrackingHistoryResponse } from '@tracking/application/dto/TrackingHistoryResponse';
import { CheckpointResponse } from '@tracking/application/dto/CheckpointResponse';
import { PaginatedResponse } from '@shared/domain/types/PaginatedResponse';

/**
 * Caso de uso para obtener el historial de tracking con paginación.
 */
export class GetTrackingHistory {
  constructor(private checkpointRepo: ICheckpointRepository) {}

  /**
   * Ejecuta el caso de uso para obtener el historial de tracking.
   * @param trackingId - ID de tracking a consultar
   * @param page - Número de página (opcional, default: 1)
   * @param itemsPerPage - Items por página (opcional, default: 10, max: 200)
   * @returns Promise con la respuesta paginada del historial
   * @throws Error si no se proporciona un trackingId
   */
  async execute(
    trackingId: string,
    page: number = 1,
    itemsPerPage: number = 10
  ): Promise<TrackingHistoryResponse> {
    if (!trackingId) throw new Error('trackingId required');
    
    const result = await this.checkpointRepo.findByTrackingId(
      trackingId,
      page,
      itemsPerPage
    );

    const transformedList: CheckpointResponse[] = result.data.map(
      (checkpoint): CheckpointResponse => ({
        id: checkpoint.id.toString(),
        unitId: checkpoint.unitId.toString(),
        trackingId: checkpoint.trackingId?.toString(),
        status: checkpoint.status.toString(),
        timestamp: checkpoint.timestamp,
        location: checkpoint.location,
        description: checkpoint.description,
      }),
    );

    return {
      history: transformedList,
      last: transformedList.length
        ? transformedList[transformedList.length - 1]
        : null,
      meta: result.meta,
    };
  }
}
