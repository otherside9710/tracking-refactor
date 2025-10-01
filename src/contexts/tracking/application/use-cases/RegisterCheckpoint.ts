import { ICheckpointRepository } from '@tracking/domain/repositories/ICheckpointRepository';
import { IUnitRepository } from '@tracking/domain/repositories/IUnitRepository';
import { Checkpoint } from '@tracking/domain/entities/Checkpoint';
import { Unit } from '@tracking/domain/entities/Unit';
import { v4 as uuidv4 } from 'uuid';
import { RegisterCheckpointDTO } from '@tracking/application/dto/RegisterCheckpointDTO';
import { CheckpointResponse } from '@tracking/application/dto/CheckpointResponse';
import { CheckpointId } from '@tracking/domain/value-objects/CheckpointId';
import { UnitId } from '@tracking/domain/value-objects/UnitId';
import { TrackingId } from '@tracking/domain/value-objects/TrackingId';
import { Status } from '@tracking/domain/value-objects/Status';

export class RegisterCheckpoint {
  constructor(
    private checkpointRepo: ICheckpointRepository,
    private unitRepo: IUnitRepository,
  ) {}

  async execute(dto: RegisterCheckpointDTO): Promise<CheckpointResponse> {
    if (!dto.unitId) throw new Error('unitId required');
    if (!dto.status) throw new Error('status required');

    const id = dto.id ?? uuidv4();
    const exists = await this.checkpointRepo.existsById(id);
    if (exists) {
      throw new Error('Checkpoint already exists');
    }

    const ts = dto.timestamp ?? new Date().toISOString();

    const checkpoint = new Checkpoint({
      id: CheckpointId.create(id),
      unitId: UnitId.create(dto.unitId),
      trackingId: dto.trackingId
        ? TrackingId.create(dto.trackingId)
        : undefined,
      status: Status.create(dto.status),
      timestamp: ts,
      location: dto.location,
      description: dto.description,
    });

    const savedCheckpoint = await this.checkpointRepo.save(checkpoint);

    const existingUnit = await this.unitRepo.findById(dto.unitId);
    const unit =
      existingUnit ??
      new Unit({
        id: UnitId.create(dto.unitId),
        trackingId: dto.trackingId
          ? TrackingId.create(dto.trackingId)
          : undefined,
        status: Status.create(dto.status),
        lastCheckpointAt: ts,
        location: dto.location,
        description: dto.description,
      });
    const updatedUnit = new Unit({
      ...unit,
      status: Status.create(dto.status),
      lastCheckpointAt: ts,
      location: dto.location,
      description: dto.description,
    });
    await this.unitRepo.upsert(updatedUnit);

    return {
      id: savedCheckpoint.id.toString(),
      unitId: savedCheckpoint.unitId.toString(),
      trackingId: savedCheckpoint.trackingId?.toString(),
      status: savedCheckpoint.status.toString(),
      timestamp: savedCheckpoint.timestamp,
      location: savedCheckpoint.location,
      description: savedCheckpoint.description,
    };
  }
}
