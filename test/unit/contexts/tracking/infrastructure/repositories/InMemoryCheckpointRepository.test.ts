import { InMemoryCheckpointRepository } from '../../../../../../src/contexts/tracking/infrastructure/repositories/InMemoryCheckpointRepository';
import { Checkpoint } from '../../../../../../src/contexts/tracking/domain/entities/Checkpoint';
import { Status } from '../../../../../../src/contexts/tracking/domain/value-objects/Status';
import { UnitId } from '../../../../../../src/contexts/tracking/domain/value-objects/UnitId';
import { CheckpointId } from '../../../../../../src/contexts/tracking/domain/value-objects/CheckpointId';
import { TrackingId } from '../../../../../../src/contexts/tracking/domain/value-objects/TrackingId';

describe('InMemoryCheckpointRepository', () => {
  let repository: InMemoryCheckpointRepository;
  let checkpoint: Checkpoint;

  beforeEach(() => {
    repository = new InMemoryCheckpointRepository();
    checkpoint = new Checkpoint({
      id: CheckpointId.create('test-id'),
      unitId: UnitId.create('test-unit-id'),
      trackingId: TrackingId.create('test-tracking-id'),
      status: Status.create('CREATED'),
      timestamp: '2025-10-01T10:00:00Z',
      location: 'Test Location',
      description: 'Test Description'
    });
  });

  describe('save', () => {
    it('should save checkpoint successfully', async () => {
      const saved = await repository.save(checkpoint);
      expect(saved).toBe(checkpoint);
    });
  });

  describe('existsById', () => {
    it('should return true for existing checkpoint', async () => {
      await repository.save(checkpoint);
      const exists = await repository.existsById(checkpoint.id.toString());
      expect(exists).toBe(true);
    });

    it('should return false for non-existing checkpoint', async () => {
      const exists = await repository.existsById('non-existing-id');
      expect(exists).toBe(false);
    });
  });

  describe('findByUnit', () => {
    it('should return checkpoints for a unit sorted by timestamp', async () => {
      const checkpoint2 = new Checkpoint({
        ...checkpoint,
        id: CheckpointId.create('test-id-2'),
        timestamp: '2025-10-01T11:00:00Z'
      });

      await repository.save(checkpoint);
      await repository.save(checkpoint2);

      const checkpoints = await repository.findByUnit(checkpoint.unitId.toString());
      
      expect(checkpoints).toHaveLength(2);
      expect(checkpoints[0].timestamp).toBe('2025-10-01T10:00:00Z');
      expect(checkpoints[1].timestamp).toBe('2025-10-01T11:00:00Z');
    });

    it('should return empty array when no checkpoints exist for unit', async () => {
      const checkpoints = await repository.findByUnit('non-existing-unit');
      expect(checkpoints).toHaveLength(0);
    });
  });

  describe('findByTrackingId', () => {
    const trackingId = 'test-tracking-id';

    beforeEach(async () => {
      // Create 15 checkpoints for pagination testing
      for (let i = 0; i < 15; i++) {
        const cp = new Checkpoint({
          ...checkpoint,
          id: CheckpointId.create(`test-id-${i}`),
          trackingId: TrackingId.create(trackingId),
          timestamp: `2025-10-01T${10+i}:00:00Z`
        });
        await repository.save(cp);
      }
    });

    it('should return first page of checkpoints with default pagination', async () => {
      const result = await repository.findByTrackingId(trackingId);
      
      expect(result.data).toHaveLength(10); // Default itemsPerPage
      expect(result.meta.currentPage).toBe(1);
      expect(result.meta.totalPages).toBe(2);
      expect(result.meta.totalItems).toBe(15);
    });

    it('should return second page of checkpoints', async () => {
      const result = await repository.findByTrackingId(trackingId, 2);
      
      expect(result.data).toHaveLength(5);
      expect(result.meta.currentPage).toBe(2);
    });

    it('should limit items per page to maximum allowed', async () => {
      const result = await repository.findByTrackingId(trackingId, 1, 300);
      
      expect(result.meta.itemsPerPage).toBe(200); // Maximum allowed
    });

    it('should return empty data for non-existing tracking id', async () => {
      const result = await repository.findByTrackingId('non-existing-tracking-id');
      
      expect(result.data).toHaveLength(0);
      expect(result.meta.totalItems).toBe(0);
      expect(result.meta.totalPages).toBe(0);
    });
  });

  describe('exists', () => {
    it('should return true for existing checkpoint with matching criteria', async () => {
      await repository.save(checkpoint);

      const exists = await repository.exists(
        checkpoint.unitId.toString(),
        checkpoint.status,
        checkpoint.timestamp
      );

      expect(exists).toBe(true);
    });

    it('should return true for checkpoint within 1 second tolerance', async () => {
      await repository.save(checkpoint);
      
      const slightlyDifferentTimestamp = '2025-10-01T10:00:00.500Z';
      const exists = await repository.exists(
        checkpoint.unitId.toString(),
        checkpoint.status,
        slightlyDifferentTimestamp
      );

      expect(exists).toBe(true);
    });

    it('should return false for non-existing checkpoint', async () => {
      const exists = await repository.exists(
        'non-existing-unit',
        Status.create('CREATED'),
        '2025-10-01T10:00:00Z'
      );

      expect(exists).toBe(false);
    });

    it('should return false for checkpoint outside time tolerance', async () => {
      await repository.save(checkpoint);
      
      const differentTimestamp = '2025-10-01T10:00:02Z'; // 2 seconds difference
      const exists = await repository.exists(
        checkpoint.unitId.toString(),
        checkpoint.status,
        differentTimestamp
      );

      expect(exists).toBe(false);
    });
  });
});