import { IUnitRepository } from '@tracking/domain/repositories/IUnitRepository';
import { UnitResponse } from '@tracking/application/dto/UnitResponse';
import { PaginatedResponse } from '@shared/domain/types/PaginatedResponse';

/**
 * Caso de uso para listar unidades por estado con paginación.
 */
export class ListUnitsByStatus {
  constructor(private unitRepo: IUnitRepository) {}

  /**
   * Ejecuta el caso de uso para listar unidades por estado.
   * @param status - Estado por el cual filtrar las unidades
   * @param page - Número de página (opcional, default: 1)
   * @param itemsPerPage - Items por página (opcional, default: 10, max: 200)
   * @returns Promise con la respuesta paginada de unidades
   * @throws Error si no se proporciona un estado
   */
  async execute(
    status: string,
    page: number = 1,
    itemsPerPage: number = 10,
  ): Promise<PaginatedResponse<UnitResponse>> {
    if (!status) throw new Error('status required');
    const result = await this.unitRepo.listByStatus(status, page, itemsPerPage);

    return {
      data: result.data.map((unit) => ({
        id: unit.id.toString(),
        trackingId: unit.trackingId?.toString(),
        status: unit.status.toString(),
        lastCheckpointAt: unit.lastCheckpointAt ?? '',
        location: unit.location,
        description: unit.description,
      })),
      meta: result.meta,
    };
  }
}
