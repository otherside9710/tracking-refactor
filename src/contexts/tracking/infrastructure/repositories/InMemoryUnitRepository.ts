import { IUnitRepository } from '@tracking/domain/repositories/IUnitRepository';
import { Unit } from '@tracking/domain/entities/Unit';
import { PaginatedResponse } from '@app/contexts/shared/domain/types/PaginatedResponse';

export class InMemoryUnitRepository implements IUnitRepository {
  private store: Unit[] = [];

  async findById(id: string): Promise<Unit | null> {
    return Promise.resolve(
      this.store.find((u) => u.id.toString() === id) ?? null,
    );
  }

  async save(unit: Unit): Promise<void> {
    this.store.push(unit);
    await Promise.resolve();
  }

  async upsert(unit: Unit): Promise<void> {
    this.store.push(unit);
    await Promise.resolve();
  }

  async listByStatus(
    status: string,
    page: number = 1,
    itemsPerPage: number = 10,
  ): Promise<PaginatedResponse<Unit>> {
    const maxItemsPerPage = 200;
    const actualItemsPerPage = Math.min(itemsPerPage, maxItemsPerPage);

    const filteredUnits = this.store.filter(
      (u) => u.status.toString() === status,
    );
    const totalItems = filteredUnits.length;
    const totalPages = Math.ceil(totalItems / actualItemsPerPage);

    const start = (page - 1) * actualItemsPerPage;
    const end = start + actualItemsPerPage;
    const paginatedUnits = filteredUnits.slice(start, end);

    return Promise.resolve({
      data: paginatedUnits,
      meta: {
        currentPage: page,
        itemsPerPage: actualItemsPerPage,
        totalItems,
        totalPages,
      },
    });
  }
}
