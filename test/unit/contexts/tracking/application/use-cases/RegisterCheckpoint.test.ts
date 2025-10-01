import { RegisterCheckpoint } from '@tracking/application/use-cases/RegisterCheckpoint';
import { ICheckpointRepository } from '@tracking/domain/repositories/ICheckpointRepository';
import { IUnitRepository } from '@tracking/domain/repositories/IUnitRepository';
import { InMemoryCheckpointRepository } from '@tracking/infrastructure/repositories/InMemoryCheckpointRepository';
import { InMemoryUnitRepository } from '@tracking/infrastructure/repositories/InMemoryUnitRepository';

describe('RegisterCheckpoint Use Case', () => {
  let checkpointRepo: ICheckpointRepository;
  let unitRepo: IUnitRepository;
  let useCase: RegisterCheckpoint;

  beforeEach(() => {
    checkpointRepo = new InMemoryCheckpointRepository();
    unitRepo = new InMemoryUnitRepository();
    useCase = new RegisterCheckpoint(checkpointRepo, unitRepo);
  });

  it('should register a new checkpoint', async () => {
    const dto = {
      unitId: 'test-unit',
      trackingId: 'test-tracking',
      status: 'IN_TRANSIT',
      timestamp: new Date().toISOString(),
      location: 'Test Location',
      description: 'Test Description'
    };

    const result = await useCase.execute(dto);

    expect(result).toBeDefined();
    expect(result.unitId).toBe(dto.unitId);
    expect(result.status).toBe(dto.status);
  });

  it('should throw error if unitId is missing', async () => {
    const dto = {
      unitId: '',
      status: 'IN_TRANSIT',
      timestamp: new Date().toISOString(),
      location: 'Test Location',
      description: 'Test Description'
    };

    await expect(useCase.execute(dto)).rejects.toThrow('unitId required');
  });

  it('should update existing unit if found', async () => {
    const dto = {
      unitId: 'test-unit',
      trackingId: 'test-tracking',
      status: 'IN_TRANSIT',
      timestamp: new Date().toISOString(),
      location: 'Test Location',
      description: 'Test Description'
    };

    await useCase.execute(dto);
    const updatedDto = { ...dto, status: 'DELIVERED' };
    const result = await useCase.execute(updatedDto);

    expect(result.status).toBe('DELIVERED');
  });
});