import { Checkpoint } from '../entities/Checkpoint';
import { Status } from '../value-objects/Status';
import { PaginatedResponse } from '@shared/domain/types/PaginatedResponse';

/**
 * Repositorio para la gestión de checkpoints.
 */
export interface ICheckpointRepository {
  /**
   * Guarda un nuevo checkpoint.
   * @param checkpoint - El checkpoint a guardar
   * @returns Promise que resuelve al checkpoint guardado
   */
  save(checkpoint: Checkpoint): Promise<Checkpoint>;

  /**
   * Verifica si existe un checkpoint por su ID.
   * @param id - ID del checkpoint
   * @returns Promise que resuelve a true si existe
   */
  existsById(id: string): Promise<boolean>;

  /**
   * Busca checkpoints por ID de unidad.
   * @param unitId - ID de la unidad
   * @returns Promise que resuelve a un array de checkpoints
   */
  findByUnit(unitId: string): Promise<Checkpoint[]>;

  /**
   * Busca checkpoints por ID de tracking con paginación.
   * @param trackingId - ID de tracking
   * @param page - Número de página (1-based)
   * @param itemsPerPage - Cantidad de items por página (máximo 200)
   * @returns Promise con la respuesta paginada de checkpoints
   */
  findByTrackingId(
    trackingId: string,
    page?: number,
    itemsPerPage?: number
  ): Promise<PaginatedResponse<Checkpoint>>;

  /**
   * Verifica si existe un checkpoint con los criterios dados.
   * @param unitId - ID de la unidad
   * @param status - Estado del checkpoint
   * @param timestamp - Marca de tiempo
   * @returns Promise que resuelve a true si existe
   */
  exists(unitId: string, status: Status, timestamp: string): Promise<boolean>;
}
