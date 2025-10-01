import { ICheckpointRepository } from '@tracking/domain/repositories/ICheckpointRepository';
import { Checkpoint } from '@tracking/domain/entities/Checkpoint';
import { Status } from '@tracking/domain/value-objects/Status';
import { PaginatedResponse } from '@app/contexts/shared/domain/types/PaginatedResponse';

export class InMemoryCheckpointRepository implements ICheckpointRepository {
  private checkpoints: Map<string, Checkpoint> = new Map();

  async save(checkpoint: Checkpoint): Promise<Checkpoint> {
    this.checkpoints.set(checkpoint.id.toString(), checkpoint);
    return Promise.resolve(checkpoint);
  }

  async existsById(id: string): Promise<boolean> {
    return Promise.resolve(this.checkpoints.has(id));
  }

  async findByUnit(unitId: string): Promise<Checkpoint[]> {
    const checkpoints = Array.from(this.checkpoints.values())
      .filter((cp) => cp.unitId.toString() === unitId)
      .sort((a, b) => a.timestamp.localeCompare(b.timestamp));
    return Promise.resolve(checkpoints);
  }

  async findByTrackingId(
    trackingId: string,
    page: number = 1,
    itemsPerPage: number = 10,
  ): Promise<PaginatedResponse<Checkpoint>> {
    const maxItemsPerPage = 200;
    const actualItemsPerPage = Math.min(itemsPerPage, maxItemsPerPage);

    const filteredCheckpoints = Array.from(this.checkpoints.values())
      .filter((cp) => cp.trackingId?.toString() === trackingId)
      .sort((a, b) => a.timestamp.localeCompare(b.timestamp));

    const totalItems = filteredCheckpoints.length;
    const totalPages = Math.ceil(totalItems / actualItemsPerPage);

    const start = (page - 1) * actualItemsPerPage;
    const end = start + actualItemsPerPage;
    const paginatedCheckpoints = filteredCheckpoints.slice(start, end);

    return Promise.resolve({
      data: paginatedCheckpoints,
      meta: {
        currentPage: page,
        itemsPerPage: actualItemsPerPage,
        totalItems,
        totalPages,
      },
    });
  }

  async exists(
    unitId: string,
    status: Status,
    timestamp: string,
  ): Promise<boolean> {
    const exists = Array.from(this.checkpoints.values()).some(
      (cp) =>
        cp.unitId.toString() === unitId &&
        cp.status.toString() === status.toString() &&
        Math.abs(
          new Date(cp.timestamp).getTime() - new Date(timestamp).getTime(),
        ) < 1000, // 1 segundo de tolerancia
    );

    return Promise.resolve(exists);
  }
}
