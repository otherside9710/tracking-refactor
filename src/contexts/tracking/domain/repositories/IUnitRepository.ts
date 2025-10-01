import { Unit } from '../entities/Unit';
import { PaginatedResponse } from '@shared/domain/types/PaginatedResponse';

/**
 * Repositorio para la gestión de unidades de envío.
 */
export interface IUnitRepository {
  /**
   * Busca una unidad por su ID único.
   * @param id - Identificador único de la unidad
   * @returns Promise que resuelve a la unidad si existe, o null si no se encuentra
   */
  findById(id: string): Promise<Unit | null>;

  /**
   * Guarda una nueva unidad en el repositorio.
   * @param unit - La unidad a guardar
   */
  save(unit: Unit): Promise<void>;

  /**
   * Lista unidades filtradas por estado con paginación.
   * @param status - Estado por el cual filtrar
   * @param page - Número de página (1-based)
   * @param itemsPerPage - Cantidad de items por página (máximo 200)
   * @returns Promise con la respuesta paginada de unidades
   */
  listByStatus(
    status: string,
    page?: number,
    itemsPerPage?: number
  ): Promise<PaginatedResponse<Unit>>;

  /**
   * Actualiza una unidad existente o la crea si no existe.
   * @param unit - La unidad a actualizar o crear
   */
  upsert(unit: Unit): Promise<void>;
}
